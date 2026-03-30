const aws = require("aws-sdk")
const { randomUUID } = require("crypto")

let dynamoDBClientParams = {}

if (process.env.IS_OFFLINE) {
  dynamoDBClientParams = {
    region: 'localhost',
    endpoint: 'http://localhost:8000',
  }
}

const dynamoDb = new aws.DynamoDB.DocumentClient(dynamoDBClientParams)

const createUsers = async (event, context) => {

  const id = randomUUID();

  const userBody = JSON.parse(event.body);

  userBody.id = id

   var params = {
        TableName: 'usersTable',
        Item: userBody
    };

    console.log(params.Item);

   return dynamoDb.put(params).promise().then(res => {
        console.log(res);
        return {
          statusCode: 201,
          body: JSON.stringify({ 'message': 'User created successfully', 'user': params.Item })
        };
    });
};

module.exports = {
  createUsers
}
