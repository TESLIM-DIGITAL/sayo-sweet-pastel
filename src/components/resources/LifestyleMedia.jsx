import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';

/**
 * Media treatment for configured Lifestyle content. Temporary entries render
 * a stable accessible placeholder until production photography is available.
 */
function LifestyleMedia({ className, media }) {
  const isPlaceholder = media.isPlaceholder || !media.src;

  return (
    <div
      aria-label={isPlaceholder ? media.alt : undefined}
      className={cn(
        'lifestyle-media',
        { 'lifestyle-media--placeholder': isPlaceholder },
        className
      )}
      role={isPlaceholder ? 'img' : undefined}
    >
      {isPlaceholder ? null : (
        <img alt={media.alt} className="lifestyle-media__image" src={media.src} />
      )}
    </div>
  );
}

LifestyleMedia.propTypes = {
  className: PropTypes.string,
  media: PropTypes.shape({
    alt: PropTypes.string.isRequired,
    isPlaceholder: PropTypes.bool,
    src: PropTypes.string,
  }).isRequired,
};

export default LifestyleMedia;
