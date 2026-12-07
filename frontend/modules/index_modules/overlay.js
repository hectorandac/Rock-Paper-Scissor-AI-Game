import Image from 'next/image'
import { TextSubtitle, TitleBottom, TitleTop, TitleWrapper, TransLuccentCover } from './styles'

export default function Overlay({ show }) {
    return (
        <TransLuccentCover out={!show}>
            <Image alt='Tutorial' src={"/tutorial.gif"} width="150" height="290" style={{marginBottom: "24px"}}/>
            <h1 style={{fontSize: "15pt", fontWeight: "lighter", margin: 0}}>Rock Paper Scissors AI</h1>
            <TextSubtitle>Press the shutter button to start playing!</TextSubtitle>
            <p style={{fontSize: "10pt", fontWeight: 400, maxWidth: "320px", margin: "0 20px", lineHeight: 1.5}}>
                Play rock paper scissors against an AI. Show your hand to the camera and a hand gesture classifier, trained from scratch, reads your move.
            </p>
            <p style={{fontSize: "9pt", fontWeight: 400, marginTop: "14px"}}>
                Built by <a href="https://hect.dev" style={{textDecoration: "underline"}}>Hector Acosta</a> · <a href="https://github.com/hectorandac/Rock-Paper-Scissor-AI-Game" style={{textDecoration: "underline"}}>Source on GitHub</a>
            </p>
        </TransLuccentCover>
    )
}