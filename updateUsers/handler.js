const aws = require("aws-sdk");

let dynamoDBClientParams = {}

if (process.env.IS_OFFLINE) {
  dynamoDBClientParams = {
    region: 'localhost',
    endpoint: 'http://localhost:8000',
  }
}

const dynamoDb = new aws.DynamoDB.DocumentClient(dynamoDBClientParams)

const updateUsers = async (event, context) => {

  let userId = event.pathParameters.id;

  const body = JSON.parse(event.body);

  var params = {
    TableName: 'usersTable',
    Key: { id: userId },
    UpdateExpression: 'set #name = :name',
    ExpressionAttributeNames: { '#name': 'name' },
    ExpressionAttributeValues: { ':name': body.name },
    returnValues: 'ALL_NEW'
  };

   return dynamoDb.update(params).promise().then(res => {
        console.log(res);
        return {
          statusCode: 200,
          body: JSON.stringify({ 'user': res.Attributes })
        };
    });
};

module.exports = {
  updateUsers
}
