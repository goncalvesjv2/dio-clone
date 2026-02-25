import { Container, Score, UserName, UserPhoto } from "./style";

const UserInfo = ({name, image, $percentual}) => {
    return (
        <Container>
            <UserPhoto src={image} alt="Foto do usuário" />
            <div>
                <UserName>{name}</UserName>
                <Score $percentual={$percentual} />
            </div>
        </Container>
    )
}

export default UserInfo;