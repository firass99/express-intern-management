/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Users endpoints
 */


const express = require('express');
const router = express.Router();
const { authenticateUser } = require('../Middleware/Auth');
const employeeController = require('../Controllers/EmployeeController');

/**
 * @swagger
 * /user/get-profile-info:
 *   get:
 *     summary: Get user profile information
 *     security:
 *       - bearerAuth: []
 *     description: Retrieves the profile information of the authenticated user
 *     responses:
 *       200:
 *         description: User profile information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 firstName:
 *                   type: string
 *                 lastName:
 *                   type: string
 *                 email:
 *                   type: string
 *                 role:
 *                   type: string
 *                 avatar:
 *                   type: string
 *       401:
 *         description: Unauthorized
 */
router.get('/get-profile-info',  employeeController.getProfileinfo);

/**
 * @swagger
 * /user/update-profile-info:
 *   put:
 *     summary: Update user profile information
 *     security:
 *       - bearerAuth: []
 *     description: Updates the profile information of the authenticated user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               email:
 *                 type: string
 *               avatar:
 *                 type: string
 *     responses:
 *       200:
 *         description: Profile updated successfully
 *       401:
 *         description: Unauthorized
 *       400:
 *         description: Invalid request data
 */
router.put('/update-profile-info',  employeeController.updateprofileinfo);

/**
 * @swagger
 * /user/get-all-employees:
 *   get:
 *     summary: Get all employees
 *     security:
 *       - bearerAuth: []
 *     description: Retrieves a list of all employees (requires appropriate permissions)
 *     responses:
 *       200:
 *         description: List of employees
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   firstName:
 *                     type: string
 *                   lastName:
 *                     type: string
 *                   email:
 *                     type: string
 *                   role:
 *                     type: string
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Insufficient permissions
 */
router.get('/get-all',  employeeController.getallemployee);

module.exports = router;



