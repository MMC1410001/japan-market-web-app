// Following https://api.example.com/guides/authentication/jwt/with-sdk/

var BoxSDK = require('box-node-sdk');

// Read config file with Box App credentials in the same directory
var config = require("config.json");

var sdk = BoxSDK.getPreconfiguredInstance(config);
var client = sdk.getAppAuthClient("enterprise");
client.folders.getItems("247701026275", { fields: 'name' })
  .then(d => console.log(d))
  .catch(err => console.log('Got an error!', err));

client.files.getReadStream("1440715732164")
  .then(d => console.log(d))
  .catch(err => console.log('Got an error!', err));