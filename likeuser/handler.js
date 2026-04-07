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

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

const likeuser = async (event, context) => {
    const body = event.Records[0].body;
    const userId = JSON.parse(body).id;
    console.log(`Received likeuser event for userId: ${userId}`);
    const params = {
        TableName: 'usersTable',
        Key: { id: userId },
        UpdateExpression: 'ADD likes :inc',
        ExpressionAttributeValues: {
            ':inc': 1
        },
        ReturnValues: 'ALL_NEW'
    }
    const result = await dynamoDb.send(new UpdateCommand(params));
    await sleep(4000)
    console.log(result);
}

module.exports = {
    likeuser
}