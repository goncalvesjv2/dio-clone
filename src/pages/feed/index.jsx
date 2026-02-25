import Card from "../../components/Card";
import Header from "../../components/Header";
import UserInfo from "../../components/UserInfo";
import { Container, MainContainer, Title, TitleRank } from './style';

const Feed = () => {
    return (
        <>
            <Header autenticado={true} />
            <MainContainer>
                <Container>
                    <Title>Feed</Title>
                    <Card />
                    <Card />
                    <Card />                    
                    <Card />                    
                    <Card />                 
                </Container>
                <div>
                    <TitleRank># RANKING 5 TOP DA SEMANA</TitleRank>
                    <UserInfo name="João Victor Gonçalves" image="https://avatars.githubusercontent.com/u/134209929?v=4" $percentual={80} />
                    <UserInfo name="João Victor Gonçalves" image="https://avatars.githubusercontent.com/u/134209929?v=4" $percentual={50} />
                    <UserInfo name="João Victor Gonçalves" image="https://avatars.githubusercontent.com/u/134209929?v=4" $percentual={35} />
                    <UserInfo name="João Victor Gonçalves" image="https://avatars.githubusercontent.com/u/134209929?v=4" $percentual={10} />
                    <UserInfo name="João Victor Gonçalves" image="https://avatars.githubusercontent.com/u/134209929?v=4" $percentual={99} />
                </div>
            </MainContainer>
        </>
    )
}

export default Feed;   