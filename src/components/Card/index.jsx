import { CardContainer, CardImage, Container , UserInfo as UserInfoContainer, UserPhoto, Subtitle, Title, ProjectDescription, Hashtag, IconContainer, Like } from "./style";
import cardImage from "../../img/card-image.png";
import { FiThumbsUp } from "react-icons/fi";

const Card = () => {
    return (
        <CardContainer>
            <CardImage src={cardImage} />
            <Container>
                <UserInfoContainer>
                    <UserPhoto src="https://avatars.githubusercontent.com/u/134209929?v=4" alt="Foto do Usuário" />
                    <div>
                        <Title>João Victor Gonçalves</Title>
                        <Subtitle>Há 10 minutos</Subtitle>
                    </div>
                </UserInfoContainer>
                <ProjectDescription>
                    <Title>Projeto para curso de HTML e CSS</Title>
                    <Subtitle>Projeto feito no curso de html e css no bootcamp da dio do Global avanade</Subtitle>
                </ProjectDescription>
                <Hashtag>#HTML #CSS #JavaScript</Hashtag>
                <IconContainer>
                    <FiThumbsUp></FiThumbsUp>
                    <Like>10</Like>
                </IconContainer>
            </Container>
        </CardContainer>
    )
}

export default Card;