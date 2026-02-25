import { Container, HeaderContainer, Menu, Row, InputContainer, InputText, UserPhoto } from './style'
import logo from '../../img/logo-dio.png'
import Button from '../Button';
import { Link, useNavigate } from 'react-router-dom';

const Header = ({autenticado}) => {
    
    const navigate = useNavigate()

    const handleLogin = () => {
        navigate('/login')
    }

    const handleRegister = () => {
        navigate('/cadastro')
    }
    
    return (
        <HeaderContainer>
            <Container>
                <Row>
                    <img src={logo} alt="Logo da DIO" />
                    {autenticado ? (
                        <>
                            <InputContainer>
                                <InputText placeholder='Buscar' />
                            </InputContainer>
                            <Menu href="#">Live Code</Menu>
                            <Menu href="#">Global</Menu>
                        </>
                    ) : null}
                </Row>
                <Row>
                    {autenticado ? (
                        <UserPhoto src="https://avatars.githubusercontent.com/u/134209929?v=4" alt="Foto do usuário" />
                    ) : (
                        <>
                            <Menu as={Link} to='/'>Home</Menu>
                            <Button title="Entrar" $variant="primary" onClick={handleLogin}/>
                            <Button title="Cadastrar" $variant="primary" onClick={handleRegister}/>
                        </>
                    )}
                </Row>
            </Container>
        </HeaderContainer>
    )
}

export default Header;