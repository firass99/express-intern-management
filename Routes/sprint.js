/**
 * @swagger
 * tags:
 *   name: Sprints
 *   description: Sprints endpoints
 */


const sprintController = require('../Controllers/sprintController');
const express = require('express');
const router = express.Router();
const { authenticateUser } = require('../Middleware/Auth');

/**
 * @swagger
 * /sprint/get-sprints/{projectId}:
 *   get:
 *     tags: [Sprints]
 *     summary: Get all sprints for a project
 *     security:
 *       - bearerAuth: []
 *     description: Retrieves all sprints associated with a specific project
 *     parameters:
 *       - in: path
 *         name: projectId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the project to get sprints for
 *     responses:
 *       200:
 *         description: List of sprints successfully retrieved
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   name:
 *                     type: string
 *                   startDate:
 *                     type: string
 *                     format: date
 *                   endDate:
 *                     type: string
 *                     format: date
 *                   status:
 *                     type: string
 *                     enum: [active, completed, planned]
 *                   projectId:
 *                     type: string
 *       401:
 *         description: Unauthorized - User not authenticated
 *       404:
 *         description: Project not found
 *       500:
 *         description: Internal server error
 */
router.get('/get-sprints/:projectId',  sprintController.getSprints);

module.exports = router;