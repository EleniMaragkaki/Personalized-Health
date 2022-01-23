/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package servlets;

import database.tables.EditSimpleUserTable;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.SQLException;
import java.util.stream.Collectors;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import mainClasses.SimpleUser;

/**
 *
 * @author Eleni_M
 */
@WebServlet(name = "UpdateUser", urlPatterns = {"/UpdateUser"})
public class UpdateUser extends HttpServlet {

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
        EditSimpleUserTable editUserObj = new EditSimpleUserTable();
        String docData;
        response.setContentType("application/json");
        docData = request.getReader().lines().collect(Collectors.joining(System.lineSeparator()));
        SimpleUser newUser = editUserObj.jsonToSimpleUser(docData);
        try {
            try {
                editUserObj.updateSimpleUserAdvanced(newUser.getUsername(),
                        newUser.getEmail(),
                        newUser.getPassword(),
                        newUser.getFirstname(),
                        newUser.getLastname(),
                        newUser.getBirthdate(),
                        newUser.getCity(),
                        newUser.getAddress(),
                        newUser.getTelephone(),
                        newUser.getHeight(),
                        newUser.getWeight(),
                        newUser.getBlooddonor(),
                        newUser.getBloodtype()
                );
                response.setStatus(200);
                try (PrintWriter out = response.getWriter()) {
                    out.println("Updated succesfuly!");
                }
            } catch (SQLException err) {
                System.out.println(err);
            }
        } catch (ClassNotFoundException err) {
            System.out.println(err);
        }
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
