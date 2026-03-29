const aws = require("aws-sdk");

let dynamoDBClientParams = {}

if (process.env.IS_OFFLINE) {
  dynamoDBClientParams = {
    region: 'localhost',
    endpoint: 'http://localhost:8000',
  }
}

const dynamoDb = new aws.DynamoDB.DocumentClient(dynamoDBClientParams)

const getUsers = async (event, context) => {

  let userId = event.pathParameters.id;

   var params = {
    ExpressionAttributeValues: { ':pk': userId },
    KeyConditionExpression: 'id = :pk',
    TableName: 'usersTable'
  };

   return dynamoDb.query(params).promise().then(res => {
        console.log(res);
        return {
          statusCode: 200,
          body: JSON.stringify({ 'user': res.Items[0] })
        };
    });
};

module.exports = {
  getUsers
}
