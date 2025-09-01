import React from "react";
import styled from "styled-components";
import { Container } from "react-bootstrap";

const Wrapper = styled.section`
  position: relative;
  padding: 60px 0 60px;
  background: #0a1420;
  z-index: 0;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: -1;
    background: ${({ $bgImage }) => ($bgImage ? `url(${$bgImage}) center/cover no-repeat` : 'none')};
    opacity: 0.18;
  }
`;

const FAQGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  @media (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 16px;
  padding: 22px;
  transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 30px rgba(210,38,38,0.15);
    border-color: rgba(210,38,38,0.45);
  }

  .q { color:#fff; font-weight:700; margin-bottom:6px; }
  .a { color: rgba(255,255,255,0.75); margin:0; }
`;

const Head = styled.div`
  text-align: center; margin-bottom: 22px;
  .title { font-size: 36px; font-weight: 800; color:#fff; text-transform: uppercase; }
  .subtitle { color: rgba(255,255,255,0.75); }
`;

const ReferrerFAQ = ({ bgImage }) => {
  return (
    <Wrapper $bgImage={bgImage}>
      <Container>
        <Head>
          <div className="title">Referrer FAQ</div>
          <div className="subtitle">Quick answers to the most common questions</div>
        </Head>

        <FAQGrid>
          <Card>
            <div className="q">When do referral links start counting purchases?</div>
            <p className="a">Links are active now. Qualified purchases made via your link are tracked and accrue rewards as per the program rules.</p>
          </Card>

          <Card>
            <div className="q">Which chains are supported?</div>
            <p className="a">Ethereum (Sepolia) and BNB Smart Chain (Testnet) during testing. Mainnet support will be announced at launch.</p>
          </Card>

          <Card>
            <div className="q">How are tiers calculated?</div>
            <p className="a">Your tier increases based on the number of unique buyers referred. Higher tiers unlock higher bonus percentages, up to 70%.</p>
          </Card>

          <Card>
            <div className="q">When can I withdraw my rewards?</div>
            <p className="a">Withdrawals are subject to a cooldown window and minimum payout threshold. You can withdraw per chain when the conditions are met.</p>
          </Card>

          <Card>
            <div className="q">What counts as a qualified referral?</div>
            <p className="a">A buyer who completed a valid token purchase through your link. Fraud, spam, or self-referrals are disqualified.</p>
          </Card>

          <Card>
            <div className="q">Where can I see my stats?</div>
            <p className="a">Visit the Referral Dashboard to view referrals, earnings, tier progress, and withdrawal history across chains.</p>
          </Card>
        </FAQGrid>
      </Container>
    </Wrapper>
  );
};

export default ReferrerFAQ;
