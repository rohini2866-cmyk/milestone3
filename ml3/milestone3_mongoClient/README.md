Task Management System
A REST API built with Node.js, Express.js, MongoDB and Mongoose to
manage daily tasks. Users can create, view, update, delete, search and
filter tasks by status and priority.
Features
Core features
- Create a task with a title, description, status, priority and
  optional due date.
- Retrieve all tasks.
- Retrieve a single task by its ID.
- Update task details.
- Delete a task.
- Validate required fields and allowed status and priority values.
- Handle invalid requests, invalid task IDs and tasks that cannot be
  found.
- Store task data in MongoDB so it remains available after the server
  restarts.
- Test API endpoints using Postman.
Additional features
- Filter tasks by status: Pending, In Progress or Completed.
- Filter tasks by priority: Low, Medium or High.
- Search tasks by title.
- Sort tasks by creation date or due date.
- Get a summary of total, pending, in-progress and completed tasks.
Technology Stack
- Runtime: Node.js
- Backend framework: Express.js
- Database: MongoDB
- ODM: Mongoose
- Environment variables: dotenv
- API testing: Postman
- Version control: Git and GitHub
Project Structure
task-management-system/
├── config/
│   └── db.js
├── models/
│   └── taskModel.js
├── controllers/
│   └── taskController.js
├── routes/
│   └── taskRoutes.js
├── middleware/
│   └── errorMiddleware.js
├── server.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
Installation and Setup
1. Clone the repository
git clone <YOUR_GITHUB_REPOSITORY_URL>
2. Open the project folder
cd task-management-system
3. Install dependencies
npm install
4. Configure environment variables
Create a .env file in the project root. Add the variables required by
your application. For example:
PORT=5000
MONGODB_URI=<YOUR_MONGODB_CONNECTION_STRING>
Replace the placeholder with your MongoDB connection string. Do not
upload .env or database credentials to GitHub. Keep .env in
.gitignore and provide a safe .env.example file.
5. Start the server
Use the start command configured in your package.json. Common examples
are:
npm start
If your project uses Nodemon, the development command may be:
npm run dev
The local API base URL will usually be:
http://localhost:5000
Confirm the port and scripts in your own .env and package.json.
API Endpoints
Base URL (local): http://localhost:5000

  Method   Endpoint                         Purpose
  GET      /                              Check server status
POST     /api/tasks                     Create a new task
GET      /api/tasks                     Retrieve all tasks
GET      /api/tasks/:id                 Retrieve a task by ID
PATCH    /api/tasks/:id                 Update a task
DELETE   /api/tasks/:id                 Delete a task
GET      /api/tasks?status=Pending      Filter tasks by status
GET      /api/tasks?priority=High       Filter tasks by priority
GET      /api/tasks?search=assignment   Search tasks by title
GET      /api/tasks?sort=latest         Sort tasks
GET      /api/tasks/stats               Retrieve task summary

The filtering, searching, sorting and summary endpoints should be
included if they have been implemented in your project.
Sample Request Body
Use this JSON body when creating a task:
{
  "title": "Complete Node.js Assignment",
  "description": "Build a REST API using Express",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-10"
}
Task Fields
  Field           Type       Description
  _id           ObjectId   Automatically generated unique ID
title         String     Required task title
description   String     Optional task description
status        String     Pending, In Progress or Completed
priority      String     Low, Medium or High
dueDate       Date       Optional task deadline
createdAt     Date       Automatically generated
updatedAt     Date       Automatically updated

Default status: Pending
Default priority: Medium
Testing with Postman
1. Start the backend server.
2. Open Postman.
3. Send requests to the endpoints listed above.
4. Check the response data and HTTP status codes.
5. Test successful CRUD operations and error cases.
6. Export your Postman collection and include it with your project
   submission.
Expected HTTP status codes include:

  Status code   Meaning
  200           Successful request
201           Resource created successfully
400           Invalid request or input
404           Resource not found
500           Internal server error
Deployment
- Live API URL: <ADD_YOUR_DEPLOYED_API_URL>
- GitHub Repository: <ADD_YOUR_GITHUB_REPOSITORY_URL>
- Database: MongoDB Atlas
Replace the placeholders above with your actual deployed API and
repository URLs after deployment. Configure the production database
connection securely in your hosting provider's environment settings.
Screenshots
Add screenshots of successful CRUD operations and error responses from
Postman here.
screenshots/
├── create-task.png
├── get-tasks.png
├── update-task.png
├── delete-task.png
└── error-response.png
Update this section with your actual screenshot files.
AI Usage Note
AI tools were used for learning support, understanding concepts,
debugging assistance and improving project documentation. The
implementation was reviewed and tested by the developer, who is
responsible for understanding the submitted code.

Edit this note to accurately describe how AI tools were used in your
project.
Author
Your Name
- GitHub: <YOUR_GITHUB_PROFILE_URL>
Note: This project is a backend REST API. Frontend development and
user authentication are not mandatory for this milestone.