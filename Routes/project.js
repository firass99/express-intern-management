/**
 * @swagger
 * tags:
 *   name: Projects
 *   description: Projects endpoints
 */


const express = require('express');
const router = express.Router();
const PorjecctController = require('../Controllers/ProjectController');
const { authenticateUser } = require('../Middleware/Auth');

/**
 * @swagger
 * /project/create-project:
 *   post:
 *     summary: Create a new project
 *     security:
 *       - bearerAuth: []
 *     description: Creates a new project with the provided details
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - description
 *             properties:
 *               name:
 *                 type: string
 *                 example: "New Project"
 *               description:
 *                 type: string
 *                 example: "Project description"
 *               startDate:
 *                 type: string
 *                 format: date
 *                 example: "2024-03-20"
 *               endDate:
 *                 type: string
 *                 format: date
 *                 example: "2024-04-20"
 *     responses:
 *       201:
 *         description: Project created successfully
 *       401:
 *         description: Unauthorized
 *       400:
 *         description: Invalid request data
 */
router.post('/create-project',  PorjecctController.createProject);

/**
 * @swagger
 * /project/get-all-projects:
 *   get:
 *     summary: Get all projects
 *     security:
 *       - bearerAuth: []
 *     description: Retrieves all projects accessible to the authenticated user
 *     responses:
 *       200:
 *         description: List of projects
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
 *                   description:
 *                     type: string
 *                   startDate:
 *                     type: string
 *                     format: date
 *                   endDate:
 *                     type: string
 *                     format: date
 *       401:
 *         description: Unauthorized
 */
router.get('/get-all-projects',  PorjecctController.getallprojects);

/**
 * @swagger
 * /project/update-project/{id}:
 *   put:
 *     summary: Update a project
 *     security:
 *       - bearerAuth: []
 *     description: Updates an existing project with the provided details
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Project ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               startDate:
 *                 type: string
 *                 format: date
 *               endDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Project updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Project not found
 */
router.put('/update-project/:id',  PorjecctController.updateproject);

module.exports = router;