import Button from "../../components/Button";
import Header from "../../components/Header";
import { Container, MainContainer, TextContent, Title, TitleHighlight } from './style';
import banner from '../../img/banner.png';
import { useNavigate } from "react-router-dom";

const Home = () => {

    const navigate = useNavigate();

    const handleLogin = () => {
        navigate('/login');
    }

    return (
        <>
            <Header />
            <MainContainer>
                <Container>
                    <div>
                        <Title>
                            <TitleHighlight>Implemente</TitleHighlight>
                            <br />
                            o seu futuro global agora!
                        </Title>
                        <TextContent>
                            Domine as tecnologias utilizadas pelas empresas mais inovadoras do mundo e encare seu novo desafio profissional, evoluindo em comunidade com os melhores experts.
                        </TextContent>
                        <Button $variant="secondary" title="Começar agora" onClick={handleLogin} />
                    </div>
                    <div>
                        <img src={banner} alt="Banner" />
                    </div>
                </Container>
            </MainContainer>
        </>
    )
}

export default Home;