import { ButtonContainer } from "./style"

const Button = ({onClick, $variant = "primary", title, ...rest}) => {
    return (
        <ButtonContainer onClick={onClick} $variant={$variant} {...rest}>{title}</ButtonContainer>
    )
}

export default Button;