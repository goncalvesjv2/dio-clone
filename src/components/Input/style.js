import styled from "styled-components";

export const InputContainer = styled.div`
    border-bottom: 1px solid #3b3450;
    display: flex;
    align-items: center;
    margin: 2rem 0;
`

export const IconContainer = styled.div`
    display: flex;
    margin-right: 0.5rem;
`

export const InputText = styled.input`
    width: 100%;
    background: transparent;
    border: none;
    color: #fff;
    font-size: 1.2rem;
    padding: 0.5rem 0;
`

export const ErrorText = styled.p`
    color: #f00;
    font-size: 0.75rem;
    margin: 0.5rem 0;
`