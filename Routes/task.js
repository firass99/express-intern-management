/**
 * @swagger
 * tags:
 *   name: Tasks
 *   description: Tasks endpoints
 */

const express = require('express');
const router = express.Router();
const taskController = require('../Controllers/taskController');
const { authenticateUser } = require('../Middleware/Auth');

/**
 * @swagger
 * /task/create-task:
 *   post:
 *     summary: Create a new task
 *     security:
 *       - bearerAuth: []
 *     description: Creates a new task with the provided details
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - projectId
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Implement feature X"
 *               description:
 *                 type: string
 *                 example: "Detailed task description"
 *               projectId:
 *                 type: string
 *               dueDate:
 *                 type: string
 *                 format: date
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *               assignees:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Task created successfully
 *       401:
 *         description: Unauthorized
 *       400:
 *         description: Invalid request data
 */
router.post('/create-task',  taskController.createtask);

/**
 * @swagger
 * /task/get-my-tasks:
 *   get:
 *     summary: Get tasks assigned to the authenticated user
 *     security:
 *       - bearerAuth: []
 *     description: Retrieves all tasks assigned to the current user
 *     responses:
 *       200:
 *         description: List of tasks
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   title:
 *                     type: string
 *                   description:
 *                     type: string
 *                   status:
 *                     type: string
 *                   priority:
 *                     type: string
 *                   dueDate:
 *                     type: string
 *                     format: date
 *       401:
 *         description: Unauthorized
 */
router.get('/get-my-tasks',  taskController.getmytasks);

/**
 * @swagger
 * /task/update-task:
 *   put:
 *     summary: Update a task
 *     security:
 *       - bearerAuth: []
 *     description: Updates an existing task with the provided details
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - taskId
 *             properties:
 *               taskId:
 *                 type: string
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *               priority:
 *                 type: string
 *               dueDate:
 *                 type: string
 *                 format: date
 *               assignees:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Task updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Task not found
 */
router.put('/update-task',  taskController.updatetask);

/**
 * @swagger
 * /task/delete-attachment/{attachmentid}:
 *   delete:
 *     summary: Delete a task attachment
 *     security:
 *       - bearerAuth: []
 *     description: Deletes a specific attachment from a task
 *     parameters:
 *       - in: path
 *         name: attachmentid
 *         required: true
 *         schema:
 *           type: string
 *         description: Attachment ID
 *     responses:
 *       200:
 *         description: Attachment deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Attachment not found
 */
router.delete('/delete-attachment/:attachmentid',  taskController.deleteattachments);

module.exports = router;