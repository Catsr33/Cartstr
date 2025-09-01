import React from "react";
import styled from "styled-components";
import { Container, Row, Col } from "react-bootstrap";

const Wrapper = styled.section`
  position: relative;
  padding: 60px 0 40px;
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

  .head { text-align: center; margin-bottom: 18px; }
  .title { font-size: 36px; font-weight: 800; color: #fff; text-transform: uppercase; }
  .subtitle { color: rgba(255,255,255,0.75); }

  .teaser {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 16px;
    padding: 22px;
    transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease;
  }
  .teaser:hover { transform: translateY(-4px); box-shadow: 0 10px 30px rgba(210,38,38,0.15); border-color: rgba(210,38,38,0.45); }

  .badge { display:inline-block; background:#3b82f6; color:#fff; padding:4px 10px; border-radius:999px; font-size:12px; font-weight:700; letter-spacing:.3px; margin-bottom:8px; }
  .coming { display:inline-block; background:#d22626; color:#fff; padding:4px 10px; border-radius:999px; font-size:12px; font-weight:700; letter-spacing:.3px; margin-left:8px; }

  .placeholder-row {
    display: grid;
    grid-template-columns: 48px 1fr 120px;
    gap: 12px;
    align-items: center;
    padding: 12px 0;
    border-top: 1px dashed rgba(255,255,255,0.12);
  }
  .placeholder-row:first-of-type { border-top: 0; }

  .rank {
    width: 48px; height: 48px; border-radius: 12px; display:flex; align-items:center; justify-content:center;
    background: rgba(210,38,38,0.18);
    color: #fff; font-weight: 800; font-size: 18px;
    border: 1px solid rgba(255,255,255,0.12);
  }
  .mask { width:100%; height: 14px; border-radius: 6px; background: rgba(255,255,255,0.08); }
  .amount { color:#F3BA2F; font-weight:800; text-align:right; }
`;

const LeaderboardTeaser = ({ bgImage }) => {
  return (
    <Wrapper $bgImage={bgImage}>
      <Container>
        <div className="head">
          <div className="title">Leaderboard</div>
          <div className="subtitle">Track top referrers and climb the ranks — featured placement and weekly highlights</div>
        </div>

        <Row className="g-4">
          <Col md={12}>
            <div className="teaser">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                <div>
                  <span className="badge">Weekly</span>
                  <span className="coming">Coming soon</span>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>Based on qualified purchases via referral links</div>
              </div>

              {[1,2,3,4,5].map((i) => (
                <div key={i} className="placeholder-row">
                  <div className="rank">{i}</div>
                  <div className="mask" />
                  <div className="amount">—</div>
                </div>
              ))}

              <div style={{ marginTop: 16, color: 'rgba(255,255,255,0.7)' }}>
                Earn higher tiers and share more to secure your spot. Full leaderboard will go live at launch.
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </Wrapper>
  );
};

export default LeaderboardTeaser;
