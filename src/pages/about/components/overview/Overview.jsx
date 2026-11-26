import AppearTitle from '@src/components/animationComponents/appearTitle/Index';
import clsx from 'clsx';
import styles from '@src/pages/about/components/overview/styles/overview.module.scss';
import useIsMobile from '@src/hooks/useIsMobile';

function Overview() {
  const isMobile = useIsMobile();

  return (
    <section className={clsx(styles.root, 'layout-grid-inner')}>
      <div className={styles.title}>
        {isMobile ? (
          <AppearTitle key="mobile-queto">
            <h3 className="h3">The front-end developer&apos;s role </h3>
            <h3 className="h3">
              is like a kind host, <span className="medium">ensuring</span>
            </h3>
            <h3 className="h3">
              visitors have a <span className="medium">smooth</span> and
            </h3>
            <h3 className="h3">
              <span className="medium">enjoyable</span> experience.
            </h3>
          </AppearTitle>
        ) : (
          <AppearTitle key="desktop-queto">
            <h3 className="h3">The front-end developer&apos;s role is like a</h3>
            <h3 className="h3">
              kind host, <span className="medium">ensuring</span> visitors have
            </h3>
            <h3 className="h3">
              a <span className="medium">smooth</span> and <span className="medium">enjoyable</span> experience.
            </h3>
          </AppearTitle>
        )}
      </div>
      <div className={clsx(styles.text, 'p-l', styles.myStory)}>
        <AppearTitle>
          <span>Some words</span>
        </AppearTitle>
      </div>
      <div className={styles.desc}>
        {!isMobile ? (
          <AppearTitle key="desktop-overview">
            <h6 className="h6">Hey there! I&apos;m a 20-year-old economics student and front-end</h6>
            <h6 className="h6">developer based in Nigeria with a passion for crafting digital experiences.</h6>
            <h6 className="h6">I bring curiosity, creativity, and a problem-solving mindset to building</h6>
            <h6 className="h6">sleek, efficient websites and apps.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>When I&apos;m not busy coding, you&apos;ll often find me soaking up inspiration from</h6>
            <h6 className="h6">the world of design. Whether it&apos;s exploring new color palettes or refining</h6>
            <h6 className="h6">user interfaces, I love bringing creativity into my work.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>When I&apos;m not immersed in coding, I enjoy playing basketball,</h6>
            <h6 className="h6">going fishing, and exploring new hiking trails to relax and recharge.</h6>

            <h6 className={clsx(styles.paddingTop, 'h6')}>I&apos;m looking forward to collaborating and creating something great!</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>Ojokheta Donald.</h6>
          </AppearTitle>
        ) : (
          <AppearTitle key="mobile-overview">
            <h6 className="h6">Hey there! I&apos;m a 20-year-old economics student and</h6>
            <h6 className="h6">front-end developer based in Nigeria with a passion for crafting</h6>
            <h6 className="h6">digital experiences. I bring curiosity, creativity, and a</h6>
            <h6 className="h6">problem-solving mindset to building sleek, efficient websites and apps.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>When I&apos;m not busy coding, you&apos;ll often find me soaking up </h6>
            <h6 className="h6">inspiration from the world of design. Whether it&apos;s exploring new</h6>
            <h6 className="h6">color palettes or refining user interfaces, I love bringing</h6>
            <h6 className="h6">creativity into my work.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>When I&apos;m not immersed in coding, I enjoy playing basketball,</h6>
            <h6 className="h6">going fishing, and exploring new hiking trails to relax</h6>
            <h6 className="h6">and recharge.</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>I&apos;m looking forward to collaborating and creating something</h6>
            <h6 className="h6">great!</h6>
            <h6 className={clsx(styles.paddingTop, 'h6')}>Ojokheta Donald.</h6>
          </AppearTitle>
        )}
      </div>
    </section>
  );
}
export default Overview;
