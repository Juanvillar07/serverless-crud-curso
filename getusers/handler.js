const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, QueryCommand } = require("@aws-sdk/lib-dynamodb");

let dynamoDBClientParams = {}

if (process.env.IS_OFFLINE) {
  dynamoDBClientParams = {
    region: 'localhost',
    endpoint: 'http://localhost:8000',
  }
}

const client = new DynamoDBClient(dynamoDBClientParams);
const dynamoDb = DynamoDBDocumentClient.from(client);

const getUsers = async (event, context) => {

  let userId = event.pathParameters.id;

   var params = {
    ExpressionAttributeValues: { ':pk': userId },
    KeyConditionExpression: 'id = :pk',
    TableName: 'usersTable'
  };

   const res = await dynamoDb.send(new QueryCommand(params));
   console.log(res);
   return {
     statusCode: 200,
     body: JSON.stringify({ 'user': res })
   };
};

module.exports = {
  getUsers
}
