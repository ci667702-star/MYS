import { AnimatePresence, motion } from 'framer-motion';
import { backgrounds, fallbackBackground } from '../../data/backgrounds.js';
import { settings } from '../../data/settings.js';
import SafeImage from '../common/SafeImage.jsx';
import Waves from './Waves.jsx';
import LightRays from './LightRays.jsx';
import Caustics from './Caustics.jsx';
import ParticleCanvas from './ParticleCanvas.jsx';

const TINTS = {
  surface: '214,228,226',
  dusk: '236,214,206',
  deep: '170,205,205',
  abyss: '150,190,180',
};

/**
 * 배경 이름 하나로 바탕색, 그림, (켜 둔 경우) 물속 효과를 그립니다.
 * 배경이 바뀌면 앞 배경 위로 새 배경이 서서히 겹쳐집니다.
 * 그림이 비어 있으면 작업 중(npm run dev)에만 구석에 채울 곳이 적힌 안내가 보입니다.
 * (이 파일은 보통 고칠 필요가 없습니다. 내용은 src/data 에서 바꿉니다)
 *
 * @param {object} props
 * @param {string} props.id 배경 이름표 (backgrounds.js)
 */
export default function SceneBackground({ id }) {
  const key = backgrounds[id] ? id : fallbackBackground;
  const bg = backgrounds[key] || {};
  const fx = bg.effects || {};
  const tone = fx.tone || 'surface';

  return (
    <div className="scene-bg">
      <AnimatePresence initial={false}>
        <motion.div
          key={key}
          className="scene-bg__layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: settings.transition.backgroundFade, ease: 'easeInOut' }}
        >
          <div className="scene-bg__color" style={{ background: bg.color }} />
          <SafeImage
            src={bg.image}
            className="scene-bg__image"
            style={{ objectFit: bg.fit || 'cover' }}
            alt=""
            fallback={
              import.meta.env.DEV ? (
                <span className="scene-bg__missing">
                  backgrounds.js › {key} › image
                </span>
              ) : null
            }
          />
          {fx.caustics && <Caustics />}
          {fx.rays && <LightRays />}
          {(fx.bubbles > 0 || fx.dust > 0) && <ParticleCanvas bubbles={fx.bubbles || 0} dust={fx.dust || 0} tint={TINTS[tone]} />}
          {fx.waves && <Waves tone={tone} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
