// Example DynamoDB integration for Node.js backend
import AWS from 'aws-sdk';

AWS.config.update({ region: 'us-east-1' }); // Set your region
const dynamoDb = new AWS.DynamoDB.DocumentClient();

export const saveUsers = async (users) => {
  const requests = users.map(user => ({
    PutRequest: { Item: user }
  }));
  const params = {
    RequestItems: { 'Users': requests }
  };
  return dynamoDb.batchWrite(params).promise();
};

export const saveWorkouts = async (workouts) => {
  const requests = workouts.map(workout => ({
    PutRequest: { Item: workout }
  }));
  const params = {
    RequestItems: { 'Workouts': requests }
  };
  return dynamoDb.batchWrite(params).promise();
};

export const getUpdates = async (table, since) => {
  // Example: Query for items updated since timestamp
  const params = {
    TableName: table,
    FilterExpression: 'updatedAt > :since',
    ExpressionAttributeValues: { ':since': since }
  };
  const result = await dynamoDb.scan(params).promise();
  return result.Items;
};
