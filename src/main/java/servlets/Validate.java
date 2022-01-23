/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package servlets;

import database.tables.EditDoctorTable;
import database.tables.EditSimpleUserTable;
import java.io.IOException;
import java.io.PrintWriter;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

/**
 *
 * @author Eleni_M
 */
@WebServlet(name = "Validate", urlPatterns = {"/validate"})
public class Validate extends HttpServlet {

    /**
     * Processes requests for both HTTP <code>GET</code> and <code>POST</code>
     * methods.
     *
     * @param request servlet request
     * @param response servlet response
     * @throws ServletException if a servlet-specific error occurs
     * @throws IOException if an I/O error occurs
     */
    protected void processRequest(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("text/html;charset=UTF-8");
        String type = request.getParameter("type");
        switch (type) {
            case "username":
                checkUsername(request, response);
                break;
            case "email":
                checkEmail(request, response);
                break;
            case "amka":
                checkAmka(request, response);
                break;
            default:
                PrintWriter out = response.getWriter();
                response.setStatus(400);
                out.println("Bad request");

        }
    }

    /**
     * Processes GET request for username validation
     *
     * @param request servlet request
     * @param response servlet response
     * @throws ServletException if a servlet-specific error occurs
     * @throws IOException if an I/O error occurs
     */
    protected void checkUsername(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("application/json");

        try {
            String username = request.getParameter("username");
            Boolean usernameDocAvailable = EditDoctorTable.checkValidUserName(username);
            Boolean usernameAvailable = EditSimpleUserTable.checkValidUserName(username);
            response.setStatus((usernameDocAvailable && usernameAvailable) ? 200 : 403);
            try (PrintWriter out = response.getWriter()) {
                out.println("{");
                out.println(toJsonString("valid") + ":" + (usernameDocAvailable && usernameAvailable));
                out.println("}");
            }
        } catch (ClassNotFoundException err) {
            try (PrintWriter out = response.getWriter()) {
                out.println("{");
                out.println("'error':'Something went wrong with your request'");
                out.println("}");
            }
        }

    }

    /**
     * Processes GET request for email validation
     *
     * @param request servlet request
     * @param response servlet response
     * @throws ServletException if a servlet-specific error occurs
     * @throws IOException if an I/O error occurs
     */
    protected void checkEmail(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("application/json");

        try {
            String email = request.getParameter("email");
            Boolean emailDocAvailable = EditDoctorTable.checkValidEmail(email);
            Boolean emailAvailable = EditSimpleUserTable.checkValidEmail(email);
            response.setStatus((emailDocAvailable && emailAvailable) ? 200 : 403);
            try (PrintWriter out = response.getWriter()) {
                out.println("{");
                out.println(toJsonString("valid") + ":" + (emailDocAvailable && emailAvailable));
                out.println("}");
            }
        } catch (ClassNotFoundException err) {
            try (PrintWriter out = response.getWriter()) {
                out.println("{");
                out.println("'error':'Something went wrong with your request'");
                out.println("}");
            }
        }

    }

    /**
     * Processes GET request for AMKA validation
     *
     * @param request servlet request
     * @param response servlet response
     * @throws ServletException if a servlet-specific error occurs
     * @throws IOException if an I/O error occurs
     */
    protected void checkAmka(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        response.setContentType("application/json");

        try {
            String amka = request.getParameter("amka");
            Boolean amkaDocAvailable = EditDoctorTable.checkValidAmka(amka);
            Boolean amkaAvailable = EditSimpleUserTable.checkValidAmka(amka);
            response.setStatus((amkaDocAvailable && amkaDocAvailable) ? 200 : 403);
            try (PrintWriter out = response.getWriter()) {
                out.println("{");
                out.println(toJsonString("valid") + ":" + (amkaDocAvailable && amkaAvailable));
                out.println("}");
            }
        } catch (ClassNotFoundException err) {
            try (PrintWriter out = response.getWriter()) {
                out.println("{");
                out.println("'error':'Something went wrong with your request'");
                out.println("}");
            }
        }

    }

    protected String toJsonString(String soonToBeJson) {
        return '"' + soonToBeJson + '"';
    }

    // <editor-fold defaultstate="collapsed" desc="HttpServlet methods. Click on the + sign on the left to edit the code.">
    /**
     * Handles the HTTP <code>GET</code> method.
     *
     * @param request servlet request
     * @param response servlet response
     * @throws ServletException if a servlet-specific error occurs
     * @throws IOException if an I/O error occurs
     */
    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        processRequest(request, response);
    }

    /**
     * Handles the HTTP <code>POST</code> method.
     *
     * @param request servlet request
     * @param response servlet response
     * @throws ServletException if a servlet-specific error occurs
     * @throws IOException if an I/O error occurs
     */
    @Override
    protected void doPost(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException {
        processRequest(request, response);
    }

    /**
     * Returns a short description of the servlet.
     *
     * @return a String containing servlet description
     */
    @Override
    public String getServletInfo() {
        return "Short description";
    }// </editor-fold>

}
