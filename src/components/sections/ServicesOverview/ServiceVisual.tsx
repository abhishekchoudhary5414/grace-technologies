'use client';

import React from 'react';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import MailOutlineIcon from '@mui/icons-material/EmailOutlined';
import HubIcon from '@mui/icons-material/Hub';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LayersIcon from '@mui/icons-material/Layers';
import TerminalIcon from '@mui/icons-material/Terminal';
import StorageIcon from '@mui/icons-material/Storage';
import DnsIcon from '@mui/icons-material/Dns';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import SyncAltIcon from '@mui/icons-material/SyncAlt';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import SearchIcon from '@mui/icons-material/Search';
import AdsClickIcon from '@mui/icons-material/AdsClick';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CurrencyPoundIcon from '@mui/icons-material/CurrencyPound';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import styles from './ServiceVisual.module.css';

interface ServiceVisualProps {
  serviceId: string;
}

const GREEN = 'var(--color-whatsapp-green-strong, #22c55e)';
const BLUE = 'var(--color-blue)';

function LiveBadge({ label }: { label: string }) {
  return (
    <div className={styles.liveProdBadge}>
      <span className={styles.beaconPingDot} />
      <span>{label}</span>
    </div>
  );
}

function StageHeader({
  icon,
  title,
  badge,
}: {
  icon: React.ReactNode;
  title: string;
  badge: string;
}) {
  return (
    <div className={styles.stageHeader}>
      <div className={styles.stageTitle}>
        {icon}
        <span>{title}</span>
      </div>
      <LiveBadge label={badge} />
    </div>
  );
}

function FeatureStrip({ items }: { items: string[] }) {
  return (
    <div className={styles.featureStrip}>
      {items.map((item) => (
        <div key={item} className={styles.featureItem}>
          <CheckCircleIcon sx={{ fontSize: 13, color: BLUE }} />
          <span>{item}</span>
        </div>
      ))}
    </div>
  );
}

function FlowLink() {
  return (
    <div className={styles.flowLink} aria-hidden="true">
      <span className={styles.packet} />
    </div>
  );
}

export default function ServiceVisual({ serviceId }: ServiceVisualProps) {
  switch (serviceId) {
    /* ------------------------------------------------------------------
       1. AI & Business Automation
       Memorable element: a workflow where a work item travels through
       trigger -> AI agent -> action.
    ------------------------------------------------------------------ */
    case 'ai-automation':
    case 'ai-business-automation':
      return (
        <div className={styles.visualContainer}>
          <div className={styles.ambientGlow} />
          <div className={styles.stage}>
            <StageHeader
              icon={<AutoAwesomeIcon sx={{ fontSize: 16, color: BLUE }} />}
              title="Workflow automation"
              badge="3 agents running"
            />

            <div className={styles.flowRow}>
              <div className={styles.node}>
                <div className={styles.nodeIcon}>
                  <MailOutlineIcon sx={{ fontSize: 17 }} />
                </div>
                <span className={styles.nodeTitle}>New enquiry</span>
                <span className={styles.nodeSub}>Email, form or chat</span>
              </div>
              <FlowLink />
              <div className={`${styles.node} ${styles.nodeActive}`}>
                <div className={`${styles.nodeIcon} ${styles.nodeIconFilled}`}>
                  <AutoAwesomeIcon sx={{ fontSize: 17 }} />
                </div>
                <span className={styles.nodeTitle}>AI agent</span>
                <span className={styles.nodeSub}>Qualifies and drafts a reply</span>
              </div>
              <FlowLink />
              <div className={styles.node}>
                <div className={styles.nodeIcon}>
                  <HubIcon sx={{ fontSize: 17 }} />
                </div>
                <span className={styles.nodeTitle}>Your tools</span>
                <span className={styles.nodeSub}>CRM, Slack, invoicing</span>
              </div>
            </div>

            <div className={styles.twoCol}>
              <div className={styles.panel}>
                <span className={styles.panelLabel}>Latest runs</span>
                <div className={styles.logList}>
                  {[
                    ['Lead scored and routed to sales', '2s ago'],
                    ['Invoice matched to purchase order', '14s ago'],
                    ['Support ticket answered and closed', '31s ago'],
                  ].map(([text, time]) => (
                    <div key={text} className={styles.logItem}>
                      <CheckCircleIcon sx={{ fontSize: 12, color: GREEN }} />
                      <span className={styles.logText}>{text}</span>
                      <span className={styles.logTime}>{time}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles.kpiStack}>
                <div className={styles.panel}>
                  <span className={styles.kpiValue}>32 hrs</span>
                  <span className={styles.kpiLabel}>Saved every week</span>
                </div>
                <div className={styles.panel}>
                  <span className={styles.kpiValue}>1,240</span>
                  <span className={styles.kpiLabel}>Tasks handled this month</span>
                </div>
              </div>
            </div>

            <FeatureStrip items={['Human approval steps', 'Works with your stack', 'Full run history']} />
          </div>
        </div>
      );

    /* ------------------------------------------------------------------
       2. Custom Software & Product Engineering
       Memorable element: a sprint board with a release card.
    ------------------------------------------------------------------ */
    case 'website-development':
    case 'custom-software':
    case 'software-development':
    case 'custom-software-product-engineering':
      return (
        <div className={styles.visualContainer}>
          <div className={styles.ambientGlow} />
          <div className={styles.stage}>
            <StageHeader
              icon={<LayersIcon sx={{ fontSize: 16, color: BLUE }} />}
              title="Product sprint"
              badge="On track"
            />

            <div className={styles.phaseRow}>
              {['Discover', 'Design', 'Build', 'Ship', 'Scale'].map((phase) => (
                <span
                  key={phase}
                  className={`${styles.phasePill} ${phase === 'Build' ? styles.phaseActive : ''}`}
                >
                  {phase}
                </span>
              ))}
            </div>

            <div className={styles.boardGrid}>
              {[
                { name: 'Backlog', tickets: [['Design', 'Role-based access'], ['API', 'Webhook retries']] },
                { name: 'In progress', tickets: [['Build', 'Customer portal'], ['Build', 'Billing module']] },
                { name: 'Shipped', tickets: [['Release', 'Onboarding flow'], ['Release', 'Audit log']] },
              ].map((col) => (
                <div key={col.name} className={styles.panel}>
                  <span className={styles.panelLabel}>{col.name}</span>
                  <div className={styles.ticketList}>
                    {col.tickets.map(([tag, title]) => (
                      <div key={title} className={styles.ticket}>
                        <span className={styles.ticketTag}>{tag}</span>
                        <span>{title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.panel}>
              <div className={styles.releaseHead}>
                <div className={styles.releaseTitle}>
                  <TerminalIcon sx={{ fontSize: 14, color: BLUE }} />
                  <span>Release 2.4 is live</span>
                </div>
                <span className={styles.releaseMeta}>Tests passing</span>
              </div>
              <div className={styles.progressTrack}>
                <div className={styles.progressFill} style={{ width: '92%' }} />
              </div>
              <span className={styles.progressNote}>92% of code covered by tests</span>
            </div>

            <FeatureStrip items={['You own the code', 'Weekly demos', 'Built to scale']} />
          </div>
        </div>
      );

    /* ------------------------------------------------------------------
       3. Enterprise Integration & Modernization
       Memorable element: legacy systems connected to cloud services
       through one integration hub, with live data packets.
    ------------------------------------------------------------------ */
    case 'app-development':
    case 'enterprise-integration':
    case 'enterprise-integration-modernization':
      return (
        <div className={styles.visualContainer}>
          <div className={styles.ambientGlow} />
          <div className={styles.stage}>
            <StageHeader
              icon={<AccountTreeIcon sx={{ fontSize: 16, color: BLUE }} />}
              title="Integration hub"
              badge="Syncing"
            />

            <div className={styles.integrationGrid}>
              <div className={styles.systemCol}>
                <span className={styles.panelLabel}>Existing systems</span>
                <div className={styles.systemCard}>
                  <DnsIcon sx={{ fontSize: 16, color: BLUE }} />
                  <div className={styles.systemText}>
                    <span className={styles.nodeTitle}>ERP</span>
                    <span className={styles.nodeSub}>On-premise</span>
                  </div>
                </div>
                <div className={styles.systemCard}>
                  <StorageIcon sx={{ fontSize: 16, color: BLUE }} />
                  <div className={styles.systemText}>
                    <span className={styles.nodeTitle}>Legacy database</span>
                    <span className={styles.nodeSub}>Oracle, SQL Server</span>
                  </div>
                </div>
              </div>

              <FlowLink />

              <div className={styles.hubCore}>
                <SyncAltIcon sx={{ fontSize: 20 }} />
                <span className={styles.hubLabel}>API layer</span>
              </div>

              <FlowLink />

              <div className={styles.systemCol}>
                <span className={styles.panelLabel}>Modern platform</span>
                <div className={styles.systemCard}>
                  <CloudQueueIcon sx={{ fontSize: 16, color: GREEN }} />
                  <div className={styles.systemText}>
                    <span className={styles.nodeTitle}>Cloud services</span>
                    <span className={styles.nodeSub}>Microservices</span>
                  </div>
                </div>
                <div className={styles.systemCard}>
                  <HubIcon sx={{ fontSize: 16, color: GREEN }} />
                  <div className={styles.systemText}>
                    <span className={styles.nodeTitle}>Data warehouse</span>
                    <span className={styles.nodeSub}>Reporting ready</span>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.panel}>
              <div className={styles.releaseHead}>
                <span className={styles.panelLabel}>Modernization progress</span>
                <span className={styles.releaseMeta}>72% moved</span>
              </div>
              <div className={styles.progressTrack}>
                <div className={styles.progressFill} style={{ width: '72%' }} />
              </div>
              <span className={styles.progressNote}>Old and new run side by side until cutover</span>
            </div>

            <FeatureStrip items={['No downtime cutover', 'REST and event APIs', 'Audit-ready security']} />
          </div>
        </div>
      );

    /* ------------------------------------------------------------------
       4. Digital Growth & Marketing
       Memorable element: a conversion funnel.
    ------------------------------------------------------------------ */
    case 'digital-marketing':
    case 'digital-growth':
    case 'digital-growth-marketing':
      return (
        <div className={styles.visualContainer}>
          <div className={styles.ambientGlow} />
          <div className={styles.stage}>
            <StageHeader
              icon={<TrendingUpIcon sx={{ fontSize: 16, color: BLUE }} />}
              title="Growth funnel"
              badge="Campaigns live"
            />

            <div className={styles.funnel}>
              {[
                { label: 'Visitors', value: '48,200', width: 100 },
                { label: 'Leads', value: '3,900', width: 74 },
                { label: 'Customers', value: '640', width: 48 },
              ].map((step, i) => (
                <div
                  key={step.label}
                  className={styles.funnelBar}
                  style={{ width: `${step.width}%`, animationDelay: `${i * 0.18}s` }}
                >
                  <span>{step.label}</span>
                  <span>{step.value}</span>
                </div>
              ))}
            </div>

            <div className={styles.chipRow}>
              {[
                { icon: <SearchIcon sx={{ fontSize: 17 }} />, name: 'SEO', note: 'Organic' },
                { icon: <AdsClickIcon sx={{ fontSize: 17 }} />, name: 'Paid ads', note: 'Search, Meta' },
                { icon: <ShareOutlinedIcon sx={{ fontSize: 17 }} />, name: 'Social', note: 'Content' },
                { icon: <EmailOutlinedIcon sx={{ fontSize: 17 }} />, name: 'Email', note: 'Nurture' },
              ].map((c) => (
                <div key={c.name} className={styles.chip}>
                  <div className={styles.chipIcon}>{c.icon}</div>
                  <span className={styles.nodeTitle}>{c.name}</span>
                  <span className={styles.nodeSub}>{c.note}</span>
                </div>
              ))}
            </div>

            <div className={styles.panel}>
              <div className={styles.releaseHead}>
                <span className={styles.panelLabel}>Qualified leads per week</span>
                <span className={styles.releaseMeta}>Rising</span>
              </div>
              <svg viewBox="0 0 300 54" className={styles.spark} preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-blue)" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="var(--color-blue)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 46 L40 40 L80 42 L120 30 L160 32 L200 20 L240 14 L300 6 L300 54 L0 54 Z"
                  fill="url(#sparkFill)"
                />
                <path
                  d="M0 46 L40 40 L80 42 L120 30 L160 32 L200 20 L240 14 L300 6"
                  fill="none"
                  stroke="var(--color-blue)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <FeatureStrip items={['Tracking you can trust', 'Monthly reporting', 'Tested creative']} />
          </div>
        </div>
      );

    /* ------------------------------------------------------------------
       5. Merchant Account Management
       Memorable element: the payment journey from basket to payout.
    ------------------------------------------------------------------ */
    case 'merchant-account-management':
    case 'merchant-account':
      return (
        <div className={styles.visualContainer}>
          <div className={styles.ambientGlow} />
          <div className={styles.stage}>
            <StageHeader
              icon={<CreditCardIcon sx={{ fontSize: 16, color: BLUE }} />}
              title="Payment journey"
              badge="Payments live"
            />

            <div className={styles.flowRow}>
              {[
                { icon: <ShoppingCartOutlinedIcon sx={{ fontSize: 16 }} />, title: 'Checkout', sub: 'Customer pays' },
                { icon: <LockOutlinedIcon sx={{ fontSize: 16 }} />, title: 'Gateway', sub: 'Card is verified' },
                { icon: <AccountBalanceIcon sx={{ fontSize: 16 }} />, title: 'Acquirer', sub: 'Bank approves' },
                { icon: <CurrencyPoundIcon sx={{ fontSize: 16 }} />, title: 'Payout', sub: 'Funds settle' },
              ].map((step, i, all) => (
                <React.Fragment key={step.title}>
                  <div className={`${styles.node} ${i === all.length - 1 ? styles.nodeActive : ''}`}>
                    <div className={`${styles.nodeIcon} ${i === all.length - 1 ? styles.nodeIconFilled : ''}`}>
                      {step.icon}
                    </div>
                    <span className={styles.nodeTitle}>{step.title}</span>
                    <span className={styles.nodeSub}>{step.sub}</span>
                  </div>
                  {i < all.length - 1 && <FlowLink />}
                </React.Fragment>
              ))}
            </div>

            <div className={styles.kpiGrid}>
              <div className={styles.panel}>
                <span className={styles.kpiValue}>97.8%</span>
                <span className={styles.kpiLabel}>Approval rate</span>
              </div>
              <div className={styles.panel}>
                <span className={styles.kpiValue}>0.4%</span>
                <span className={styles.kpiLabel}>Chargeback ratio</span>
              </div>
              <div className={styles.panel}>
                <span className={styles.kpiValue}>£12,480</span>
                <span className={styles.kpiLabel}>Next payout</span>
              </div>
            </div>

            <div className={styles.panel}>
              <span className={styles.panelLabel}>We look after</span>
              <div className={styles.tagRow}>
                {['Account setup', 'Risk and KYC checks', 'Chargeback support', 'Multi-currency'].map((t) => (
                  <span key={t} className={styles.tag}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <FeatureStrip items={['PCI DSS aligned', '3-D Secure ready', 'UK and US acquirers']} />
          </div>
        </div>
      );

    default:
      return null;
  }
}