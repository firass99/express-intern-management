/**
 * @swagger
 * tags:
 *   name: Comments
 *   description: Comments endpoints
 */

const express = require('express');
const commentController = require('../Controllers/CommentController');
const { authenticateUser } = require('../Middleware/Auth');
const Router = express.Router();

// Task comments routes
/**
 * @swagger
 * /comment/task/{taskId}/get-comments:
 *   get:
 *     summary: Get comments for a task
 *     security:
 *       - bearerAuth: []
 *     description: Retrieves all comments for a specific task
 *     parameters:
 *       - in: path
 *         name: taskId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the task
 *     responses:
 *       200:
 *         description: List of comments
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   content:
 *                     type: string
 *                   author:
 *                     type: object
 *                   createdAt:
 *                     type: string
 *                     format: date-time
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task not found
 */
Router.get('/task/:taskId/get-comments',  commentController.getComments);

/**
 * @swagger
 * /comment/task/create-comment:
 *   post:
 *     summary: Create a comment on a task
 *     security:
 *       - bearerAuth: []
 *     description: Creates a new comment on a specific task
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - taskId
 *               - content
 *             properties:
 *               taskId:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       201:
 *         description: Comment created successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task not found
 */
Router.post('/task/create-comment',  commentController.createComment);

/**
 * @swagger
 * /comment/task/update-comment:
 *   put:
 *     summary: Update a task comment
 *     security:
 *       - bearerAuth: []
 *     description: Updates an existing comment on a task
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - commentId
 *               - content
 *             properties:
 *               commentId:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       200:
 *         description: Comment updated successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not comment owner
 *       404:
 *         description: Comment not found
 */
Router.put('/task/update-comment',  commentController.updateComment);

/**
 * @swagger
 * /comment/task/delete-comment/{commentId}:
 *   delete:
 *     summary: Delete a task comment
 *     security:
 *       - bearerAuth: []
 *     description: Deletes a specific comment from a task
 *     parameters:
 *       - in: path
 *         name: commentId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the comment to delete
 *     responses:
 *       200:
 *         description: Comment deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not comment owner
 *       404:
 *         description: Comment not found
 */
Router.delete('/task/delete-comment/:commentId',  commentController.deleteComment);

/**
 * @swagger
 * /comment/task/comment/{commentId}/reply/create-reply:
 *   post:
 *     summary: Create a reply to a task comment
 *     security:
 *       - bearerAuth: []
 *     description: Creates a new reply to a specific task comment
 *     parameters:
 *       - in: path
 *         name: commentId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the parent comment
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *     responses:
 *       201:
 *         description: Reply created successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Comment not found
 */
Router.post('/task/comment/:commentId/reply/create-reply',  commentController.createReply);

/**
 * @swagger
 * /comment/task/comment/reply/update-reply:
 *   put:
 *     summary: Update a reply to a task comment
 *     security:
 *       - bearerAuth: []
 *     description: Updates an existing reply to a task comment
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - replyId
 *               - content
 *             properties:
 *               replyId:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       200:
 *         description: Reply updated successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not reply owner
 *       404:
 *         description: Reply not found
 */
Router.put('/task/comment/reply/update-reply',  commentController.updateReply);

/**
 * @swagger
 * /comment/task/comment/{commentId}/reply/delete-reply/{replyId}:
 *   delete:
 *     summary: Delete a reply to a task comment
 *     security:
 *       - bearerAuth: []
 *     description: Deletes a specific reply to a task comment
 *     parameters:
 *       - in: path
 *         name: commentId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the parent comment
 *       - in: path
 *         name: replyId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the reply to delete
 *     responses:
 *       200:
 *         description: Reply deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not reply owner
 *       404:
 *         description: Reply or comment not found
 */
Router.delete('/task/comment/:commentId/reply/delete-reply/:replyId',  commentController.deleteReply);

// Project comments routes
/**
 * @swagger
 * /comment/project/{projectId}/get-comments:
 *   get:
 *     summary: Get comments for a project
 *     security:
 *       - bearerAuth: []
 *     description: Retrieves all comments for a specific project
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the project
 *     responses:
 *       200:
 *         description: List of comments
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found
 */
Router.get('/project/:projectId/get-comments',  commentController.getProjectComments);

/**
 * @swagger
 * /comment/project/create-comment:
 *   post:
 *     summary: Create a comment on a project
 *     security:
 *       - bearerAuth: []
 *     description: Creates a new comment on a specific project
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - projectId
 *               - content
 *             properties:
 *               projectId:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       201:
 *         description: Comment created successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found
 */
Router.post('/project/create-comment',  commentController.createProjectComment);

/**
 * @swagger
 * /comment/project/update-comment:
 *   put:
 *     summary: Update a project comment
 *     security:
 *       - bearerAuth: []
 *     description: Updates an existing comment on a project
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - commentId
 *               - content
 *             properties:
 *               commentId:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       200:
 *         description: Comment updated successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not comment owner
 *       404:
 *         description: Comment not found
 */
Router.put('/project/update-comment',  commentController.updateComment);

/**
 * @swagger
 * /comment/project/delete-comment/{commentId}:
 *   delete:
 *     summary: Delete a project comment
 *     security:
 *       - bearerAuth: []
 *     description: Deletes a specific comment from a project
 *     parameters:
 *       - in: path
 *         name: commentId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the comment to delete
 *     responses:
 *       200:
 *         description: Comment deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not comment owner
 *       404:
 *         description: Comment not found
 */
Router.delete('/project/delete-comment/:commentId',  commentController.deleteComment);

/**
 * @swagger
 * /comment/project/comment/{commentId}/reply/create-reply:
 *   post:
 *     summary: Create a reply to a project comment
 *     security:
 *       - bearerAuth: []
 *     description: Creates a new reply to a specific project comment
 *     parameters:
 *       - in: path
 *         name: commentId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the parent comment
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - content
 *             properties:
 *               content:
 *                 type: string
 *     responses:
 *       201:
 *         description: Reply created successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Comment not found
 */
Router.post('/project/comment/:commentId/reply/create-reply',  commentController.createReply);

/**
 * @swagger
 * /comment/project/comment/reply/update-reply:
 *   put:
 *     summary: Update a reply to a project comment
 *     security:
 *       - bearerAuth: []
 *     description: Updates an existing reply to a project comment
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - replyId
 *               - content
 *             properties:
 *               replyId:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       200:
 *         description: Reply updated successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not reply owner
 *       404:
 *         description: Reply not found
 */
Router.put('/project/comment/reply/update-reply',  commentController.updateReply);

/**
 * @swagger
 * /comment/project/comment/{commentId}/reply/delete-reply/{replyId}:
 *   delete:
 *     summary: Delete a reply to a project comment
 *     security:
 *       - bearerAuth: []
 *     description: Deletes a specific reply to a project comment
 *     parameters:
 *       - in: path
 *         name: commentId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the parent comment
 *       - in: path
 *         name: replyId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the reply to delete
 *     responses:
 *       200:
 *         description: Reply deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Not reply owner
 *       404:
 *         description: Reply or comment not found
 */
Router.delete('/project/comment/:commentId/reply/delete-reply/:replyId',  commentController.deleteReply);

module.exports = Router;