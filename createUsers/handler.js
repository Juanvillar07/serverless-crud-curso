const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, PutCommand } = require("@aws-sdk/lib-dynamodb");
const { randomUUID } = require("crypto")

let dynamoDBClientParams = {}

if (process.env.IS_OFFLINE) {
  dynamoDBClientParams = {
    region: 'localhost',
    endpoint: 'http://localhost:8000',
  }
}

const client = new DynamoDBClient(dynamoDBClientParams);
const dynamoDb = DynamoDBDocumentClient.from(client);

const createUsers = async (event, context) => {

  const id = randomUUID();

  const userBody = JSON.parse(event.body);

  userBody.id = id

   var params = {
        TableName: 'usersTable',
        Item: userBody
    };

    console.log(params.Item);

   const res = await dynamoDb.send(new PutCommand(params));
   console.log(res);
   return {
     statusCode: 201,
     body: JSON.stringify({ 'message': 'User created successfully', 'user': params.Item })
   };
};

module.exports = {
  createUsers
}
