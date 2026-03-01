package petpals.exceptions;

/*
 * Excepción notificada si no existe el identificador de la entidad.
 */

@SuppressWarnings("serial")
public class EntityNotFoundException extends Exception {

	public EntityNotFoundException(String msg, Throwable causa) {		
		super(msg, causa);
	}
	
	public EntityNotFoundException(String msg) {
		super(msg);		
	}
	
		
}
