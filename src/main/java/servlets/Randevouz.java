/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package servlets;

import database.tables.EditRandevouzTable;
import java.io.IOException;
import java.io.PrintWriter;
import java.sql.SQLException;
import java.util.logging.Level;
import java.util.logging.Logger;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

/**
 *
 * @author Eleni_M
 */
@WebServlet(name = "Randevouz", urlPatterns = {"/Randevouz"})
public class Randevouz extends HttpServlet {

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
            throws ServletException, IOException, SQLException {
        getDocRndevouz(request, response);
    }


    protected void getDocRndevouz(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException, SQLException {

        int docId = Integer.parseInt(request.getParameter("docId"));
        String date = request.getParameter("date");

        response.setContentType("application/json");
        EditRandevouzTable randevouz = new EditRandevouzTable();
        try {
            try {
                String docRandevouz = randevouz.PrintDocRandevouz(docId, date);
                try (PrintWriter out = response.getWriter()) {
                    response.setStatus(200);
                    out.println("[");
                    out.println(docRandevouz);
                    out.println("]");

                }
            } catch (ClassNotFoundException err) {
                try (PrintWriter out = response.getWriter()) {
                    response.setStatus(400);
                    out.println("{");
                    out.println("'error':'Something went wrong with your request'");
                    out.println("}");
                }
            }
        } catch (SQLException err) {
            System.out.println("Could not make SQL requet for docRandevouz");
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
        try {
            processRequest(request, response);
        } catch (SQLException ex) {
            Logger.getLogger(Randevouz.class.getName()).log(Level.SEVERE, null, ex);
        }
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
        try {
            processRequest(request, response);
        } catch (SQLException ex) {
            Logger.getLogger(Randevouz.class.getName()).log(Level.SEVERE, null, ex);
        }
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
