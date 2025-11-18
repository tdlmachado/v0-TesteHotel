package database;

import java.sql.*;

public class AdministradorDAO {
    private Connection connection;

    public AdministradorDAO() {
        this.connection = DatabaseConnection.getInstance().getConnection();
    }

    // Autenticar administrador
    public boolean autenticar(String usuario, String senha) {
        String sql = "SELECT * FROM administradores WHERE usuario = ? AND senha = ?";
        try (PreparedStatement stmt = connection.prepareStatement(sql)) {
            stmt.setString(1, usuario);
            stmt.setString(2, senha);
            ResultSet rs = stmt.executeQuery();
            return rs.next();
        } catch (SQLException e) {
            e.printStackTrace();
            return false;
        }
    }

    // Inserir novo administrador
    public boolean inserirAdmin(String usuario, String senha) {
        String sql = "INSERT INTO administradores (usuario, senha) VALUES (?, ?)";
        try (PreparedStatement stmt = connection.prepareStatement(sql)) {
            stmt.setString(1, usuario);
            stmt.setString(2, senha);
            stmt.executeUpdate();
            return true;
        } catch (SQLException e) {
            e.printStackTrace();
            return false;
        }
    }
}
