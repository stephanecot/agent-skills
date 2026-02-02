package {{BASE_PACKAGE}}.service;

import {{BASE_PACKAGE}}.dto.UserDto;
import {{BASE_PACKAGE}}.exception.ResourceNotFoundException;
import {{BASE_PACKAGE}}.mapper.UserMapper;
import {{BASE_PACKAGE}}.model.User;
import {{BASE_PACKAGE}}.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service layer for User business logic
 */
@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    /**
     * Find all users
     */
    public List<UserDto> findAll() {
        log.debug("Finding all users");
        return userRepository.findAll().stream()
                .map(userMapper::toDto)
                .collect(Collectors.toList());
    }

    /**
     * Find user by ID
     */
    public UserDto findById(Long id) {
        log.debug("Finding user by id: {}", id);
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return userMapper.toDto(user);
    }

    /**
     * Create a new user
     */
    @Transactional
    public UserDto create(UserDto userDto) {
        log.debug("Creating new user: {}", userDto.getEmail());
        
        // Additional business logic here (e.g., check if email exists)
        if (userRepository.existsByEmail(userDto.getEmail())) {
            throw new IllegalArgumentException("Email already exists: " + userDto.getEmail());
        }
        
        User user = userMapper.toEntity(userDto);
        User savedUser = userRepository.save(user);
        log.info("User created successfully with id: {}", savedUser.getId());
        
        return userMapper.toDto(savedUser);
    }

    /**
     * Update an existing user
     */
    @Transactional
    public UserDto update(Long id, UserDto userDto) {
        log.debug("Updating user with id: {}", id);
        
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        
        // Update fields
        existingUser.setFirstName(userDto.getFirstName());
        existingUser.setLastName(userDto.getLastName());
        existingUser.setEmail(userDto.getEmail());
        
        User updatedUser = userRepository.save(existingUser);
        log.info("User updated successfully with id: {}", updatedUser.getId());
        
        return userMapper.toDto(updatedUser);
    }

    /**
     * Delete a user
     */
    @Transactional
    public void delete(Long id) {
        log.debug("Deleting user with id: {}", id);
        
        if (!userRepository.existsById(id)) {
            throw new ResourceNotFoundException("User not found with id: " + id);
        }
        
        userRepository.deleteById(id);
        log.info("User deleted successfully with id: {}", id);
    }
}
