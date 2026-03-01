package petpals.handlers;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import petpals.exceptions.EmailAlreadyExistsException;
import petpals.exceptions.EntityNotFoundException;
import petpals.exceptions.RepositoryException;

@ControllerAdvice
public class ValidationHandler {

	@ExceptionHandler(MethodArgumentNotValidException.class)
	protected ResponseEntity<Object> handleMethodArgumentNotValid(MethodArgumentNotValidException ex) {

		Map<String, Map<String, String>> error = new HashMap<>();

		Map<String, String> errors = new HashMap<>();

		ex.getBindingResult().getAllErrors().forEach((e) -> {
			String fieldName = ((FieldError) e).getField();
			String message = e.getDefaultMessage();
			errors.put(fieldName, message);
		});

		error.put("error", errors);

		return new ResponseEntity<Object>(error, HttpStatus.BAD_REQUEST);
	}

	@ExceptionHandler(HttpMessageNotReadableException.class)
	protected ResponseEntity<Object> handleHttpMessageNotReadable(HttpMessageNotReadableException ex) {

		Throwable rootCause = ex.getRootCause();

		Map<String, String> errors = new HashMap<>();

		errors.put("causa", rootCause != null ? rootCause.getMessage() : "Causa desconocida");

		errors.put("error", "No se pudo leer el mensaje HTTP");

		return new ResponseEntity<Object>(errors, HttpStatus.BAD_REQUEST);
	}

	@ExceptionHandler(IllegalArgumentException.class)
	public ResponseEntity<Object> handleException(IllegalArgumentException ex) {

		Map<String, String> errors = new HashMap<>();

		errors.put("error", ex.getMessage());

		return new ResponseEntity<Object>(errors, HttpStatus.BAD_REQUEST);
	}

	@ExceptionHandler(RepositoryException.class)
	public ResponseEntity<Object> handleException(RepositoryException ex) {

		Map<String, String> errors = new HashMap<>();

		errors.put("error", ex.getMessage());

		return new ResponseEntity<Object>(errors, HttpStatus.INTERNAL_SERVER_ERROR);
	}

	@ExceptionHandler(EntityNotFoundException.class)
	public ResponseEntity<Object> handleException(EntityNotFoundException ex) {

		Map<String, String> errors = new HashMap<>();

		errors.put("error", ex.getMessage());

		return new ResponseEntity<Object>(errors, HttpStatus.BAD_REQUEST);
	}

	@ExceptionHandler(EmailAlreadyExistsException.class)
	public ResponseEntity<Object> handleException(EmailAlreadyExistsException ex) {

		Map<String, String> errors = new HashMap<>();

		errors.put("error", ex.getMessage());

		return new ResponseEntity<Object>(errors, HttpStatus.CONFLICT);
	}

	@ExceptionHandler(BadCredentialsException.class)
	public ResponseEntity<Object> handleException(BadCredentialsException ex) {

		Map<String, String> errors = new HashMap<>();

		errors.put("error", "El usuario o contraseña no son correctos.");

		return new ResponseEntity<Object>(errors, HttpStatus.BAD_REQUEST);
	}

	@ExceptionHandler(AccessDeniedException.class)
	public ResponseEntity<Object> handleException(AccessDeniedException ex) {

		Map<String, String> errors = new HashMap<>();

		errors.put("error", ex.getMessage());

		return new ResponseEntity<Object>(errors, HttpStatus.UNAUTHORIZED);
	}

	@ExceptionHandler(UsernameNotFoundException.class)
	public ResponseEntity<Object> handleException(UsernameNotFoundException ex) {

		Map<String, String> errors = new HashMap<>();

		errors.put("error", ex.getMessage());

		return new ResponseEntity<Object>(errors, HttpStatus.NOT_FOUND);
	}

	@ExceptionHandler(IOException.class)
	public ResponseEntity<Object> handleException(IOException ex) {

		Map<String, String> errors = new HashMap<>();

		errors.put("error", ex.getMessage());

		return new ResponseEntity<Object>(errors, HttpStatus.UNSUPPORTED_MEDIA_TYPE);
	}
	
	@ExceptionHandler(IllegalStateException.class)
	public ResponseEntity<Object> handleException(IllegalStateException ex) {

		Map<String, String> errors = new HashMap<>();

		errors.put("error", ex.getMessage());

		return new ResponseEntity<Object>(errors, HttpStatus.INTERNAL_SERVER_ERROR);
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<Object> handleException(Exception ex) {

		Map<String, String> errors = new HashMap<>();

		errors.put("error", ex.getMessage());

		return new ResponseEntity<Object>(errors, HttpStatus.INTERNAL_SERVER_ERROR);
	}

}
