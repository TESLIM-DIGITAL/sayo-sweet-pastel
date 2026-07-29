import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';

/**
 * Renders configured Home media while keeping temporary asset references safe.
 * Placeholder media deliberately renders an accessible visual treatment instead
 * of requesting an asset that has not yet been added to the project.
 */
function HomeMedia({
  className,
  media,
  showPlaceholderLabel = true,
}) {
  const isPlaceholder = media.isPlaceholder || !media.src;

  return (
    <div
      aria-label={isPlaceholder ? media.alt : undefined}
      className={cn(
        'home-media',
        { 'home-media--placeholder': isPlaceholder },
        className
      )}
      role={isPlaceholder ? 'img' : undefined}
    >
      {isPlaceholder ? (
        showPlaceholderLabel ? (
          <span className="home-media__label">{media.alt}</span>
        ) : null
      ) : (
        <img
          alt={media.alt}
          className="home-media__image"
          src={media.src}
        />
      )}
    </div>
  );
}

HomeMedia.propTypes = {
  className: PropTypes.string,
  media: PropTypes.shape({
    alt: PropTypes.string.isRequired,
    isPlaceholder: PropTypes.bool,
    src: PropTypes.string,
  }).isRequired,
  showPlaceholderLabel: PropTypes.bool,
};

export default HomeMedia;
