import PropTypes from 'prop-types';

import { cn } from '../../lib/cn';
import Card from '../ui/Card';
import Stack from '../ui/Stack';
import Text from '../typography/Text';

/**
 * Announces in-progress loading without reserving loading behavior for a
 * particular data source or page.
 */
function LoadingState({ className, message = 'Loading content' }) {
  return (
    <Card
      aria-live="polite"
      as="div"
      className={cn('loading-state', className)}
      padding="lg"
      role="status"
      variant="muted"
    >
      <Stack align="center" gap="sm">
        <span aria-hidden="true" className="loading-state__indicator" />
        <Text align="center" tone="muted">
          {message}
        </Text>
      </Stack>
    </Card>
  );
}

LoadingState.propTypes = {
  className: PropTypes.string,
  message: PropTypes.string,
};

export default LoadingState;
