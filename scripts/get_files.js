// [07/23/24] Demo : Get PDFs from Supabase storage
// Call from run_get_files.sh with secrets populated

const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

async function getFiles() {
  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);

  // Add column with patient ID's. Querying by name might be difficult.
  const { data, error } = await supabase
    .from('Documents')
    .select('filename')
    .eq('patient_name', 'test');
    // .eq('patient_name', 'Roslyn Palik');

  if (error) {
    console.log('Error fetching data:', error);
    return;
  }
  
  const filename = data[0].filename;
  console.log('Fetching file', filename);

  const { data: pdfData, error: pdfError } = await supabase.storage
    .from('pdfs')
    .download(filename);
  
  if (pdfError) {
    console.log('Error downloading file:', pdfError);
    return;
  }

  console.log('File fetched successfully');

  // Convert Blob to Buffer and save locally
  const arrayBuffer = await pdfData.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const outputFilePath = path.join(__dirname, filename);

  fs.writeFileSync(outputFilePath, buffer);
  console.log('File saved to', outputFilePath);

  // Open the file using `open`
  exec(`open "${outputFilePath}"`, (err) => {
    if (err) {
      console.log('Error opening file:', err);
    } else {
      console.log('File opened successfully');
    }
  });
}

getFiles().catch(console.error);
