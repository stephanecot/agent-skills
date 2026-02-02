package {{BASE_PACKAGE}}.mapper;

import {{BASE_PACKAGE}}.dto.UserDto;
import {{BASE_PACKAGE}}.model.User;
import org.springframework.stereotype.Component;

/**
 * Mapper for User entity and UserDto
 * Note: Consider using MapStruct for automatic mapping generation
 */
@Component
public class UserMapper {

    public UserDto toDto(User user) {
        if (user == null) {
            return null;
        }
        
        UserDto dto = new UserDto();
        dto.setId(user.getId());
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        dto.setEmail(user.getEmail());
        dto.setCreatedAt(user.getCreatedAt());
        dto.setUpdatedAt(user.getUpdatedAt());
        
        return dto;
    }

    public User toEntity(UserDto dto) {
        if (dto == null) {
            return null;
        }
        
        User user = new User();
        user.setId(dto.getId());
        user.setFirstName(dto.getFirstName());
        user.setLastName(dto.getLastName());
        user.setEmail(dto.getEmail());
        
        return user;
    }
}
