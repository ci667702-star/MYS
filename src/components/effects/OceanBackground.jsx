import { AnimatePresence, motion } from 'framer-motion';
import { backgrounds, fallbackBackground } from '../../data/backgrounds.js';
import { settings } from '../../data/settings.js';
import SafeImage from '../common/SafeImage.jsx';
import Waves from './Waves.jsx';
import LightRays from './LightRays.jsx';
import Caustics from './Caustics.jsx';
import ParticleCanvas from './ParticleCanvas.jsx';

const TINTS = {
  surface: '200,250,255',
  dusk: '255,225,230',
  deep: '150,235,240',
  abyss: '120,220,210',
};

/**
 * 배경 id 하나로 그라데이션 + 이미지 + 바다 효과(파도/빛/물방울)를 모두 그립니다.
 * 배경 id 가 바뀌면 이전 배경 위로 새 배경이 서서히 겹쳐집니다.
 *
 * @param {object} props
 * @param {string} props.id backgrounds.js 의 배경 id
 * @param {boolean} [props.dim=false] 대사 가독성을 위해 살짝 어둡게
 */
export default function OceanBackground({ id, dim = false }) {
  const key = backgrounds[id] ? id : fallbackBackground;
  const bg = backgrounds[key] || {};
  const fx = bg.effects || {};
  const tone = fx.tone || 'surface';

  return (
    <div className={`ocean ocean--${tone} ${dim ? 'is-dim' : ''}`}>
      <AnimatePresence initial={false}>
        <motion.div
          key={key}
          className="ocean__scene"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: settings.transition.backgroundFade, ease: 'easeInOut' }}
        >
          <div className="ocean__gradient" style={{ background: bg.gradient }} />
          <SafeImage src={bg.image} className="ocean__image" alt="" />
          {bg.overlay && <div className="ocean__overlay" style={{ background: bg.overlay }} />}
          {fx.caustics && <Caustics />}
          {fx.rays && <LightRays />}
          {(fx.bubbles > 0 || fx.dust > 0) && (
            <ParticleCanvas bubbles={fx.bubbles || 0} dust={fx.dust || 0} tint={TINTS[tone]} />
          )}
          {fx.waves && <Waves tone={tone} />}
        </motion.div>
      </AnimatePresence>
      <div className="ocean__vignette" />
    </div>
  );
}
