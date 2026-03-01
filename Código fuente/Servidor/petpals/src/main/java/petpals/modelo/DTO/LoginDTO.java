package petpals.modelo.DTO;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotEmpty;

public class LoginDTO {

	@NotEmpty(message = "El email no debe estar vacío.")
	@Email
	private String email;
	@NotEmpty(message = "La contraseñan no debe estar vacía.")
	private String contrasena;
	
	public LoginDTO() {
		
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getContrasena() {
		return contrasena;
	}

	public void setContrasena(String contrasena) {
		this.contrasena = contrasena;
	}

}
