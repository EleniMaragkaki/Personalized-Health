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
import java.util.logging.Level;
import java.util.logging.Logger;
import java.util.stream.Collectors;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

/**
 *
 * @author Eleni_M
 */
@WebServlet(name = "CreateUser", urlPatterns = {"/createUser"})
public class CreateUser extends HttpServlet {

    /**
     * Processes requests for both HTTP <code>GET</code> and <code>POST</code>
     * methods.
     *
     * @param request servlet request
     * @param response servlet response
     * @throws ServletException if a servlet-specific error occurs
     * @throws IOException if an I/O error occurs
     * @throws java.lang.ClassNotFoundException
     */
    protected void processRequest(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException, ClassNotFoundException {
        response.setContentType("text/html;charset=UTF-8");

        String type = request.getParameter("type");
        switch (type) {
            case "doctor":
                registerDoc(request, response);
                break;
            case "simpleUser":
                registerSimpleUser(request, response);
                break;

            default:
                PrintWriter out = response.getWriter();
                response.setStatus(400);
                out.println("Bad request");

        }

//        try (PrintWriter out = response.getWriter()) {
//            /* TODO output your page here. You may use following sample code. */
//            out.println("<!DOCTYPE html>");
//            out.println("<html>");
//            out.println("<head>");
//            out.println("<title>Servlet CreateUser</title>");
//            out.println("</head>");
//            out.println("<body>");
//            out.println("<h1>Servlet CreateUser at " + request.getContextPath() + "</h1>");
//            out.println("</body>");
//            out.println("</html>");
//        }
    }

    protected void registerDoc(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException, ClassNotFoundException {
        String docData;
        response.setContentType("application/json");

        try {
            docData = request.getReader().lines().collect(Collectors.joining(System.lineSeparator()));
            EditDoctorTable edt = new EditDoctorTable();
            edt.addDoctorFromJSON(docData);
            PrintWriter out = response.getWriter();
            response.setStatus(200);
            out.println("Doctor registered successfuly");
        } catch (ClassNotFoundException err) {
            try (PrintWriter out = response.getWriter()) {
                out.println("{");
                out.println("'error':'Something went wrong with your request'");
                out.println("}");
            }
        }
    }

    protected void registerSimpleUser(HttpServletRequest request, HttpServletResponse response)
            throws ServletException, IOException, ClassNotFoundException {
        response.setContentType("application/json");
        String simpleUserData;
        try {

            simpleUserData = request.getReader().lines().collect(Collectors.joining(System.lineSeparator()));
            EditSimpleUserTable eut = new EditSimpleUserTable();
            eut.addSimpleUserFromJSON(simpleUserData);
            PrintWriter out = response.getWriter();
            response.setStatus(200);
            out.println("Simple user registered successfuly");
        }
 catch (ClassNotFoundException err) {
            try (PrintWriter out = response.getWriter()) {
            out.println("{");
            out.println("'error':'Something went wrong with your request'");
            out.println("}");
        }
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
        } catch (ClassNotFoundException ex) {
            Logger.getLogger(CreateUser.class.getName()).log(Level.SEVERE, null, ex);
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
        } catch (ClassNotFoundException ex) {
            Logger.getLogger(CreateUser.class.getName()).log(Level.SEVERE, null, ex);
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
