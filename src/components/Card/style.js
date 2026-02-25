import styled from "styled-components";

export const CardContainer = styled.div`
    background-color: #3B4651;
    border-radius: 0.5rem;
`

export const CardImage = styled.img`
    width: 100%;
    height: 180px;
`

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    padding: 0.5rem 1rem;
    gap: 0.5rem;
`

export const UserPhoto = styled.img`
    width: 2rem;
    height: 2rem;
    border-radius: 50%;
    margin-right: 0.5rem;
    border: 3px solid #fff;
`

export const UserInfo = styled.div`
    display: flex;
    align-items: center;
`

export const Title = styled.h3`
    font-size: 1.2rem;
    font-weight: 700;
    color: #fff;
    font-style: bold;
` 

export const Subtitle = styled.p`
    font-size: 0.75rem;
    font-weight: 400;
    color: #fff;
`

export const ProjectDescription = styled.div`
    display: flex;
    flex-direction: column;
    margin: 0.5rem 0;
`

export const Hashtag = styled.p`
    color: #ffffff80;
    font-size: 0.75rem;
    font-weight: 700;
    font-style: bold;
`

export const IconContainer = styled.div`
    display: flex;
    gap: 0.5rem;
    align-items: center;
`
export const Like = styled.p`
    font-size: 1rem;
    font-weight: 700;
    font-style: bold;  
`