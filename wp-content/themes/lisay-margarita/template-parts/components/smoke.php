<?php
/**
 * Atmospheric smoke layers (parity with Next Smoke).
 *
 * @package Lisay_Margarita
 * @var array{intensity?: string, tone?: string, class?: string} $args
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$intensity = $args['intensity'] ?? 'medium';
$tone      = $args['tone'] ?? 'light';
$extra     = $args['class'] ?? '';

$opacity = match ( $intensity ) {
	'soft'   => 0.5,
	'strong' => 1.0,
	default  => 0.75,
};

$is_dark = $tone === 'dark';
$a       = lisay_public_url( $is_dark ? 'images/smoke-dark-a.avif' : 'images/smoke-light-a.avif' );
$b       = lisay_public_url( $is_dark ? 'images/smoke-dark-b.avif' : 'images/smoke-light-b.avif' );
$c       = lisay_public_url( $is_dark ? 'images/smoke-dark-c.avif' : 'images/smoke-1.avif' );
$blend   = $is_dark ? 'mix-blend-screen' : 'mix-blend-multiply';
$blend_c = $is_dark ? 'mix-blend-soft-light' : 'mix-blend-multiply';
?>
<div class="lisay-smoke pointer-events-none absolute inset-0 overflow-hidden <?php echo esc_attr( $extra ); ?>" aria-hidden="true">
	<div class="absolute -inset-[35%] smoke-layer-a" style="opacity:<?php echo esc_attr( (string) $opacity ); ?>">
		<img src="<?php echo esc_url( $a ); ?>" alt="" class="absolute inset-0 h-full w-full object-cover scale-125 <?php echo esc_attr( $blend ); ?>" decoding="async" />
	</div>
	<div class="absolute -inset-[45%] smoke-layer-b" style="opacity:<?php echo esc_attr( (string) ( $opacity * 0.95 ) ); ?>">
		<img src="<?php echo esc_url( $b ); ?>" alt="" class="absolute inset-0 h-full w-full object-cover scale-110 blur-[1px] <?php echo esc_attr( $blend ); ?>" decoding="async" />
	</div>
	<div class="absolute -inset-[25%] smoke-layer-a" style="opacity:<?php echo esc_attr( (string) ( $opacity * 0.8 ) ); ?>;animation-duration:38s">
		<img src="<?php echo esc_url( $c ); ?>" alt="" class="absolute inset-0 h-full w-full object-cover scale-150 blur-[2px] <?php echo esc_attr( $blend_c ); ?>" decoding="async" />
	</div>
	<div class="absolute -inset-[50%] smoke-layer-b" style="opacity:<?php echo esc_attr( (string) ( $opacity * 0.55 ) ); ?>;animation-duration:48s">
		<img src="<?php echo esc_url( $a ); ?>" alt="" class="absolute inset-0 h-full w-full object-cover scale-[1.6] blur-[3px] <?php echo esc_attr( $blend ); ?>" decoding="async" />
	</div>
	<div
		class="absolute inset-0 <?php echo $is_dark ? 'bg-[radial-gradient(ellipse_at_20%_85%,rgba(255,255,255,0.28),transparent_50%),radial-gradient(ellipse_at_85%_15%,rgba(255,255,255,0.18),transparent_45%),radial-gradient(ellipse_at_50%_50%,rgba(255,255,255,0.06),transparent_60%)]' : 'bg-[radial-gradient(ellipse_at_50%_100%,rgba(160,160,165,0.12),transparent_55%)]'; ?>"
	></div>
</div>