import PropTypes from 'prop-types';

import PageHeader from '../components/feedback/PageHeader';
import Section from '../components/ui/Section';

/**
 * Reusable page-level introduction for configuration-driven content pages.
 */
function PageIntroduction({ content, tone = 'accent' }) {
  return (
    <Section containerSize="wide" spacing="lg" tone={tone}>
      <PageHeader
        description={content.description}
        eyebrow={content.eyebrow}
        title={content.title}
      />
    </Section>
  );
}

PageIntroduction.propTypes = {
  content: PropTypes.shape({
    description: PropTypes.string.isRequired,
    eyebrow: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
  tone: PropTypes.oneOf(['default', 'muted', 'accent']),
};

export default PageIntroduction;
