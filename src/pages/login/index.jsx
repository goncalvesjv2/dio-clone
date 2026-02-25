import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/Button";
import Header from "../../components/Header";
import Input from "../../components/Input";
import { MainContainer, TextLogin, Title, TextContainer, Wrapper, CriarConta, EsqueciSenha, LinkContainer, Column, Form } from "./style";
import { MdEmail, MdLock } from "react-icons/md";
import { useForm } from "react-hook-form";
import * as yup from 'yup';
import { yupResolver } from "@hookform/resolvers/yup";
import { api } from "../../services/api";

const schema = yup.object({
    email: yup.string().email('E-mail inválido').required('Campo obrigatório'),
    password: yup.string().min(6, 'No mínimo 6 caracteres').required('Campo obrigatório'),
}).required()

const Login = () => {

    const navigate = useNavigate();

    const { control, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
        mode: 'onChange',
    })

    const onSubmit = async (formData) => {
        try {
            const { data } = await api.get(`/users?email=${formData.email}&password=${formData.password}`);
            console.log(data)
            if (data.length >= 1) {
                navigate('/feed')
            } else {
                alert('E-mail ou senha inválido')
            }
        } catch (e) {
            console.error('Erro ao chamar a API', e)
            alert('Houve um erro')
        }
    }
    return (
        <>
            <Header />
            <MainContainer>
                <TextContainer>
                    <Title>A plataforma para você aprender com experts, dominar as principais tecnologias e entrar mais rápido nas empresas mais desejadas.</Title>
                </TextContainer>
                <Wrapper>
                    <Title>Faça seu login</Title>
                    <TextLogin>Faça seu login e make the change._</TextLogin>
                    <Form onSubmit={handleSubmit(onSubmit)}>
                        <Input name="email" control={control} errorMessage={errors?.email?.message} placeholder="E-mail" leftIcon={<MdEmail color="#8647AD" size={20} />} type="email" />
                        <Input name="password" control={control} errorMessage={errors?.password?.message} placeholder="Password" leftIcon={<MdLock color="#8647AD" size={20} />} type="password" />
                        <Button title="Entrar" $variant="secondary" type="submit" />
                    </Form>
                    <LinkContainer>
                        <EsqueciSenha href="#">Esqueci minha senha</EsqueciSenha>
                        <CriarConta as={Link} to='/cadastro'>Criar conta</CriarConta>
                    </LinkContainer>
                </Wrapper>
            </MainContainer>
        </>
    )
}

export default Login;