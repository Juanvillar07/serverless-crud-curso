const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, UpdateCommand } = require("@aws-sdk/lib-dynamodb");

let dynamoDBClientParams = {}

if (process.env.IS_OFFLINE) {
  dynamoDBClientParams = {
    region: 'localhost',
    endpoint: 'http://localhost:8000',
  }
}

const client = new DynamoDBClient(dynamoDBClientParams);
const dynamoDb = DynamoDBDocumentClient.from(client);

const updateUsers = async (event, context) => {

  let userId = event.pathParameters.id;

  const body = JSON.parse(event.body);

  var params = {
    TableName: 'usersTable',
    Key: { id: userId },
    UpdateExpression: 'set #name = :name',
    ExpressionAttributeNames: { '#name': 'name' },
    ExpressionAttributeValues: { ':name': body.name },
    ReturnValues: 'ALL_NEW'
  };

   const res = await dynamoDb.send(new UpdateCommand(params));
   console.log(res);
   return {
     statusCode: 200,
     body: JSON.stringify({ 'user': res.Attributes })
   };
};

module.exports = {
  updateUsers
}
