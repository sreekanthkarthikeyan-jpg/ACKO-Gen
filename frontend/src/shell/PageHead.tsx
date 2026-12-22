import { Typography } from '../umbrella';

/** The top of a page: what it is and one line about it. */
export const PageHead = ({ title, children }: { title: string; children: string }) => (
  <div className="ig-page-head">
    <div>
      <Typography textStyle="heading-xl" as="h1">{title}</Typography>
      <Typography textStyle="body-lg-regular" color="secondary">{children}</Typography>
    </div>
  </div>
);
