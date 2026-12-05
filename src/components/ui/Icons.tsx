import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

/** Exact Framer Phosphor Star icon (filled green in Hero & Testimonials) */
export function StarFillIcon({ size = 16, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M 9.749 15.477 L 14.879 18.632 C 15.151 18.797 15.496 18.782 15.753 18.594 C 16.01 18.406 16.128 18.082 16.053 17.772 L 14.658 11.886 L 19.223 7.948 C 19.461 7.739 19.552 7.409 19.455 7.108 C 19.357 6.806 19.09 6.592 18.774 6.563 L 12.783 6.075 L 10.475 0.488 C 10.354 0.193 10.068 0 9.749 0 C 9.431 0 9.144 0.193 9.023 0.488 L 6.715 6.075 L 0.724 6.563 C 0.406 6.59 0.136 6.806 0.038 7.109 C -0.06 7.412 0.034 7.745 0.275 7.953 L 4.84 11.89 L 3.445 17.772 C 3.37 18.082 3.488 18.406 3.745 18.594 C 4.002 18.782 4.347 18.797 4.619 18.632 Z"
        transform="translate(2.251 2.25)"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Exact Framer Benefit 1 Balance Scale icon */
export function ScaleIcon({ size = 32, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M 0 7.5 C 0 9.157 1.875 9.75 3 9.75 C 4.125 9.75 6 9.157 6 7.5 L 3 0 Z"
        transform="translate(2.25 8.25)"
        fill="currentColor"
        fillOpacity={0.25}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 0 7.5 C 0 9.157 1.875 9.75 3 9.75 C 4.125 9.75 6 9.157 6 7.5 L 3 0 Z"
        transform="translate(15.75 5.25)"
        fill="currentColor"
        fillOpacity={0.25}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 0 0 L 0 16.5"
        transform="translate(12 3.75)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 0 0 L 4.5 0"
        transform="translate(9.75 20.25)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 0 3 L 13.5 0"
        transform="translate(5.25 5.25)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Exact Framer Benefit 2 Runner / Speed icon */
export function RunnerIcon({ size = 32, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M 0 2.25 C 0 1.007 1.007 0 2.25 0 C 3.493 0 4.5 1.007 4.5 2.25 C 4.5 3.493 3.493 4.5 2.25 4.5 C 1.007 4.5 0 3.493 0 2.25 Z"
        transform="translate(12 3)"
        fill="currentColor"
        fillOpacity={0.25}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 0 0.899 C 0 0.899 3 -1.508 7.5 1.555 C 12.232 4.771 15 3.51 15 3.51"
        transform="translate(5.25 9.001)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 0 0 C 1.672 0.36 6.127 1.766 6.127 6.641"
        transform="translate(10.373 15.109)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 9.604 0 C 9.035 2.225 6.263 8.922 0 8.296"
        transform="translate(3 10.454)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Exact Framer Benefit 3 Dumbbell / Power icon */
export function PowerIcon({ size = 32, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M 0.75 13.5 C 0.336 13.5 0 13.164 0 12.75 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 3 0 C 3.414 0 3.75 0.336 3.75 0.75 L 3.75 12.75 C 3.75 13.164 3.414 13.5 3 13.5 Z"
        transform="translate(5.25 5.25)"
        fill="currentColor"
        fillOpacity={0.25}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 0.75 13.5 C 0.336 13.5 0 13.164 0 12.75 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 3 0 C 3.414 0 3.75 0.336 3.75 0.75 L 3.75 12.75 C 3.75 13.164 3.414 13.5 3 13.5 Z"
        transform="translate(15 5.25)"
        fill="currentColor"
        fillOpacity={0.25}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 0 0 L 2.25 0 C 2.664 0 3 0.336 3 0.75 L 3 8.25 C 3 8.664 2.664 9 2.25 9 L 0 9"
        transform="translate(18.75 7.5)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 3 9 L 0.75 9 C 0.336 9 0 8.664 0 8.25 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 3 0"
        transform="translate(2.25 7.5)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 0 0 L 6 0 M 12.75 0 L 14.25 0 M -8.25 0 L -6.75 0"
        transform="translate(9 12)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Exact Framer Pie/Donut Chart icon */
export function PieChartIcon({ size = 20, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M 0 18 C 4.971 18 9 13.971 9 9 C 9 4.029 4.971 0 0 0 L 0 5.25 C 2.071 5.25 3.75 6.929 3.75 9 C 3.75 11.071 2.071 12.75 0 12.75 Z"
        transform="translate(12 3)"
        fill="currentColor"
        fillOpacity={0.35}
      />
      <path
        d="M 0 0 L 0 5.25"
        transform="translate(12 15.75)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 1.206 4.5 C -0.831 8.028 -0.244 12.483 2.636 15.364 C 5.516 18.244 9.972 18.831 13.5 16.794 C 17.027 14.758 18.748 10.606 17.694 6.671 C 16.64 2.737 13.075 0 9.001 0 L 9.001 5.25 C 10.698 5.25 12.184 6.391 12.623 8.03 C 13.062 9.669 12.345 11.399 10.875 12.248 C 9.405 13.096 7.549 12.852 6.349 11.652 C 5.149 10.451 4.904 8.595 5.753 7.125 Z"
        transform="translate(2.999 3)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Exact Framer Sparkles icon */
export function SparklesIcon({ size = 20, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M 5.65 10.849 L 0.485 8.946 C 0.194 8.839 0 8.561 0 8.25 C 0 7.939 0.194 7.661 0.485 7.553 L 5.65 5.65 L 7.553 0.485 C 7.661 0.194 7.939 0 8.25 0 C 8.561 0 8.839 0.194 8.946 0.485 L 10.849 5.65 L 16.014 7.553 C 16.306 7.661 16.5 7.939 16.5 8.25 C 16.5 8.561 16.306 8.839 16.014 8.946 L 10.849 10.849 L 8.946 16.014 C 8.839 16.306 8.561 16.5 8.25 16.5 C 7.939 16.5 7.661 16.306 7.553 16.014 Z"
        transform="translate(2.25 5.25)"
        fill="currentColor"
        fillOpacity={0.3}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 0 0 L 0 4.5"
        transform="translate(16.5 1.5)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M 0 0 L 4.5 0"
        transform="translate(14.25 3.75)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Exact Framer Clock History icon */
export function HistoryIcon({ size = 20, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M 0 8.25 C 0 3.694 3.694 0 8.25 0 C 12.806 0 16.5 3.694 16.5 8.25 C 16.5 12.806 12.806 16.5 8.25 16.5 C 3.694 16.5 0 12.806 0 8.25 Z"
        transform="translate(3.75 3.75)"
        fill="currentColor"
        fillOpacity={0.25}
      />
      <path
        d="M 0 0 L 0 4.5 L 3.75 6.75"
        transform="translate(12 7.5)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 3.75 3.75 L 0 3.75 L 0 0"
        transform="translate(3 6)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 3.337 14.25 C 6.629 17.356 11.807 17.231 14.945 13.97 C 18.082 10.709 18.007 5.529 14.777 2.36 C 11.546 -0.808 6.366 -0.783 3.166 2.416 C 2.063 3.534 1.151 4.588 0 6"
        transform="translate(3 3.75)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Exact Framer Trend Chart icon */
export function TrendChartIcon({ size = 20, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M 0 0 L 16.5 0 C 17.328 0 18 0.672 18 1.5 L 18 15 L 0 15 Z"
        transform="translate(3 4.5)"
        fill="currentColor"
        fillOpacity={0.25}
      />
      <path
        d="M 18 15 L 0 15 L 0 0"
        transform="translate(3 4.5)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 15.75 0 L 9 6.75 L 6 3.75 L 0 9.75"
        transform="translate(3 6.75)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 3.75 3.75 L 3.75 0 L 0 0"
        transform="translate(15 6.75)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Exact Framer Infinity icon */
export function InfinityIcon({ size = 20, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M 8.497 6.762 L 7.682 7.682 C 6.395 8.969 4.46 9.354 2.778 8.658 C 1.096 7.961 0 6.32 0 4.5 C 0 2.68 1.096 1.039 2.778 0.343 C 4.46 -0.354 6.395 0.031 7.682 1.318 L 13.318 7.682 C 14.605 8.969 16.541 9.354 18.222 8.658 C 19.904 7.961 21 6.32 21 4.5 C 21 2.68 19.904 1.039 18.222 0.343 C 16.541 -0.354 14.605 0.031 13.318 1.318 L 12.504 2.238"
        transform="translate(1.5 7.5)"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Exact Framer Chat Dots icon */
export function ChatIcon({ size = 20, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M 4.493 16.79 C 8.403 19.053 13.386 18.066 16.138 14.483 C 18.891 10.9 18.56 5.831 15.365 2.636 C 12.17 -0.559 7.101 -0.89 3.518 1.863 C -0.065 4.615 -1.052 9.598 1.211 13.508 L 0.039 17.01 C -0.051 17.279 0.019 17.577 0.22 17.777 C 0.421 17.978 0.718 18.049 0.987 17.959 Z"
        transform="translate(3.001 3.002)"
        fill="currentColor"
        fillOpacity={0.25}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="8" cy="12" r="1.125" fill="currentColor" />
      <circle cx="12" cy="12" r="1.125" fill="currentColor" />
      <circle cx="16" cy="12" r="1.125" fill="currentColor" />
    </svg>
  );
}

/** Social X Icon (18x18) */
export function XSocialIcon({ size = 18, className, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M4 4l11.733 16h4.267l-11.733 -16z M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Social Instagram Icon (18x18) */
export function InstagramSocialIcon({
  size = 18,
  className,
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect
        x="3.75"
        y="3.75"
        width="16.5"
        height="16.5"
        rx="4.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="3.75" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16.875" cy="7.125" r="0.9" fill="currentColor" />
    </svg>
  );
}

/** Social YouTube Icon (18x18) */
export function YouTubeSocialIcon({
  size = 18,
  className,
  ...props
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <rect
        x="2.25"
        y="5.25"
        width="19.5"
        height="13.5"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M10.25 9.25L15 12L10.25 14.75V9.25Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
