import { Link, useNavigate } from 'react-router-dom';
import Button from '../../components/Button';
import Header from '../../components/Header';
import Input from '../../components/Input';
import { SignIn, MainContainer, MakeLogin, Subtitle, TextContainer, Title, Wrapper, Form } from './style';
import { MdEmail, MdLock, MdPerson } from 'react-icons/md';
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { api } from '../../services/api';

const schema = yup.object({
    name: yup.string().required('Campo obrigatório'),
    email: yup.string().email('E-mail inválido').required('Campo obrigatório'),
    password: yup.string().min(6, 'No mínimo 6 caracteres').required('Campo obrigatório')
})

const Cadastro = () => {

    const navigate = useNavigate();

    const { control, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(schema),
        mode: 'onChange',
    })

    const onSubmit = async (formData) => {
        try {
            const { data } = await api.post('/users', formData);
            if (data.id) {
                navigate('/login')
            } else {
                alert('Erro ao criar conta')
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
                    <Title>Comece agora grátis</Title>
                    <Subtitle>Crie sua conta e make the change._</Subtitle>
                    <Form onSubmit={handleSubmit(onSubmit)}>
                        <Input name="name" control={control} errorMessage={errors?.name?.message} leftIcon={<MdPerson color='#8647AD' size={20} />} placeholder="Nome completo" type="text" />
                        <Input name="email" control={control} errorMessage={errors?.email?.message} leftIcon={<MdEmail color='#8647AD' size={20} />} placeholder="E-mail" type="email" />
                        <Input name="password" control={control} errorMessage={errors?.password?.message} leftIcon={<MdLock color='#8647AD' size={20} />} placeholder="Password" type="password" />
                        <Button title="Criar minha conta" $variant='secondary'/>
                    </Form>
                    <Subtitle>Ao clicar em "criar minha conta grátis", declaro que aceito as Políticas de Privacidade e os Termos de Uso da DIO.</Subtitle>
                    <SignIn as={Link} to='/login'>
                        Já tenho conta.
                        <MakeLogin> Fazer Login</MakeLogin>
                    </SignIn>
                </Wrapper>
            </MainContainer>
        </>
    )
}

export default Cadastro;