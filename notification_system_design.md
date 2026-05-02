# Stage 1 - API Design

In this stage, I am designing the APIs required for a campus notification system. The system allows students to receive notifications related to placements, events, and results.

The main functionalities required are:

* Fetch notifications
* View unread notifications
* Mark notifications as read
* Send notifications
* Support real-time updates

Headers

All APIs require authentication.

Authorization: Bearer <token>
Content-Type: application/json

Response Status

200 OK – success
400 Bad Request – invalid input
401 Unauthorized – invalid or missing token

Get all notifications

Endpoint:
GET /notifications

This API returns all notifications for the authenticated user.

Example response:
{
"notifications": [
{
"id": "uuid",
"type": "Placement",
"message": "Company is hiring",
"isRead": false,
"createdAt": "timestamp"
}
]
}

Get unread notifications

Endpoint:
GET /notifications/unread

This API returns only unread notifications.

Example response:
{
"notifications": [
{
"id": "uuid",
"type": "Event",
"message": "Tech fest",
"isRead": false,
"createdAt": "timestamp"
}
]
}

Mark notification as read

Endpoint:
PATCH /notifications/:id/read

This API marks a notification as read.

Example response:
{
"message": "Notification marked as read"
}

Send notification

Endpoint:
POST /notifications

This API is used to send a notification to selected users.

Example request:
{
"type": "Placement",
"message": "Amazon hiring",
"recipients": ["student1", "student2"]
}

Example response:
{
"message": "Notification sent successfully"
}

Send notification to all users

Endpoint:
POST /notifications/broadcast

This API sends a notification to all users.

Example request:
{
"type": "Event",
"message": "Holiday declared"
}

Example response:
{
"message": "Broadcast successful"
}

Real-time notification approach

To provide real-time updates, WebSockets can be used. The client maintains a connection with the server, and whenever a new notification is created, the server pushes it instantly to the client. This avoids repeated API calls and improves performance.

Basic data structure

Each notification contains:

* id
* userId
* type (Placement, Event, Result)
* message
* isRead
* createdAt

# Stage 2 - Database Design

I would use PostgreSQL as the database because the data is structured and requires efficient querying and indexing.

Tables

Users

* id
* name
* email

Notifications

* id
* type
* message
* createdAt

UserNotifications

* id
* userId
* notificationId
* isRead

Issues with large data

* Large number of notifications can slow down queries
* Frequent reads can overload the database

Solutions

* Use indexing on important columns
* Use pagination to limit results
* Partition tables for large datasets

# Stage 3 - Query Optimization

Given query:

SELECT * FROM notifications
WHERE studentID = 1042 AND isRead = false
ORDER BY createdAt DESC;

This query is slow because it does a full table scan without proper indexing.

Solution:

Create a composite index:

CREATE INDEX idx_student_read_created
ON notifications(studentID, isRead, createdAt DESC);

Adding indexes on every column is not effective because it increases memory usage and slows down write operations.

Query to find students who received placement notifications in the last 7 days:

SELECT studentID
FROM notifications
WHERE notificationType = 'Placement'
AND createdAt >= NOW() - INTERVAL 7 DAY;

# Stage 4 - Performance Improvement

Problem

Notifications are fetched on every page load, causing high load on the database.

Solutions

* Use caching (Redis) to store frequently accessed data
* Use pagination to limit results
* Use push-based updates instead of polling

Trade-offs

* Caching may return slightly outdated data
* Pagination improves performance but requires additional handling on the client side

# Stage 5 - notify_all Redesign

Problems in given approach

* Sequential execution makes it slow
* No retry mechanism if email fails
* Tight coupling between operations

Improved solution

* Use a message queue such as Kafka or RabbitMQ
* Process tasks asynchronously
* Add retry mechanism for failures

Conclusion

Saving to database and sending emails should be handled separately to improve reliability and scalability.

# Stage 6 - Priority Notifications

Approach

Notifications are prioritized based on type and recency.

Priority order:
Placement > Result > Event

Each notification is assigned a weight based on type and combined with timestamp. Notifications are sorted and top 10 are selected.

Efficient maintenance

To maintain top 10 efficiently as new notifications arrive, a priority queue or heap can be used.
