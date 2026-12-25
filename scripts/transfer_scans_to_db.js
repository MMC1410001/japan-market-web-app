// Call from run.sh with secrets populated
// Following https://api.example.com/guides/authentication/jwt/with-sdk/

var BoxSDK = require('box-node-sdk');
const { createClient } = require('@supabase/supabase-js');

// For Vercel functions to run for 5 minutes.
// https://vercel.com/changelog/serverless-functions-can-now-run-up-to-5-minutes
// TODO(shraman): Fix: SyntaxError: Unexpected token 'export'
// export const maxDuration = 300;

async function syncFiles() {
  // Initialize Supabase client
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

  // Initialize Box SDK
  // var sdk = BoxSDK.getPreconfiguredInstance(config);
  const privateKey = process.env.BOX_PRIVATE_KEY.replace(/\\n/g, '\n');
  var sdk = new BoxSDK({
    clientID: process.env.BOX_CLIENT_ID,
    clientSecret: process.env.BOX_CLIENT_SECRET,
    appAuth: {
      keyID: process.env.BOX_PUBLIC_KEY_ID,
      privateKey: privateKey,
      passphrase: process.env.BOX_PASSPHRASE
    },
    enterpriseID: process.env.BOX_ENTERPRISE_ID
  });
  var client = sdk.getAppAuthClient("enterprise");
  console.log(`Intialized Box SDK.`);

  // Get list of files in Box folder
  const files = await client.folders.getItems(process.env.BOX_FOLDER_ID, { fields: 'name' });
  console.log(`Retrieved files: ${files}`);

  for (const file of files.entries) {
    // Extract upload date from filename
    // const dateString = file.name.match(/Scan(\d{4}-\d{2}-\d{2})_(\d{2}\d{2}\d{2})\.pdf/)[1];

    // Convert dateString to a Date object
    // const uploadDate = new Date(dateString);
    const uploadDate = new Date();

    // Check if file exists in Supabase
    const { data: existingFiles } = await supabase
      .from('Documents')
      .select('filename')
      .eq('filename', file.name);

    if (existingFiles.length === 0) {
      console.log(`Row does not exist for ${file.name}. Attempting upload.`);

      // TODO: Change so that it checks first in Supabase Storage before doing expensive client.getReadStream

      // File doesn't exist in Supabase, so upload it to Supabase Storage
      const fileStream = await client.files.getReadStream(file.id);
      const { data: uploadedFile, error: uploadError } = await supabase.storage
        .from('pdfs')
        .upload(file.name, fileStream);

      if (uploadError) {
        // Only continue execution if the error is that the file already exists
        // in Storage but not in the table (in which case we want to add a row)
        if (uploadError.error == 'Duplicate') {
          console.log(`File already exists in Supabase Storage: ${file.name}`);
        } else {
          console.error('Error uploading file:', uploadError);
          throw uploadError;
        }
      } else {
        console.log(`Uploaded file to Supabase Storage: ${JSON.stringify(uploadedFile)}`);
      }

      // Add row to documents table
      const { data: insertedRow, error: insertError } = await supabase
        .from('Documents')
        .insert([
          { filename: file.name, upload_date: uploadDate, file_path: file.name},
        ]);
      
      if (insertError) {
        console.error('Error inserting row:', insertError);
        throw insertError;
      } else {
        console.log(`Added row to documents table: ${JSON.stringify(insertedRow)}`);
      }
    } else {
      console.log(`Row already exists for ${file.name}`);
    }
  }
}

syncFiles().catch(console.error);
