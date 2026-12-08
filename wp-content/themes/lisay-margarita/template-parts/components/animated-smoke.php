<?php
/**
 * WebGL animated smoke canvas host.
 *
 * @package Lisay_Margarita
 * @var array<string, mixed> $args
 */

declare(strict_types=1);

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$defaults = array(
	'tone'               => 'rose',
	'class'              => '',
	'opacity'            => 1,
	'density'            => 1.15,
	'scale'              => 1.33,
	'turbulence'         => 0.5,
	'smoke_opacity'      => 1.55,
	'speed'              => 0.7,
	'side_bias'          => 1,
	'focus_x'            => 0.72,
	'focus_y'            => 0.48,
	'interactive'        => true,
	'scroll_linked'      => true,
	'cursor_sensitivity' => 1,
	'min_cursor_speed'   => 0.4,
	'max_cursor_speed'   => 2.6,
	'impulse_strength'   => 1,
	'inertia'            => 0.94,
	'decay'              => 0.968,
	'influence_radius'   => 0.4,
	'expansion'          => 1.1,
	'curl'               => 0.385,
);

$cfg = array_merge( $defaults, $args );
?>
<div
	class="pointer-events-none absolute inset-0 overflow-hidden <?php echo esc_attr( (string) $cfg['class'] ); ?>"
	data-lisay-animated-smoke
	data-tone="<?php echo esc_attr( (string) $cfg['tone'] ); ?>"
	data-opacity="<?php echo esc_attr( (string) $cfg['opacity'] ); ?>"
	data-density="<?php echo esc_attr( (string) $cfg['density'] ); ?>"
	data-scale="<?php echo esc_attr( (string) $cfg['scale'] ); ?>"
	data-turbulence="<?php echo esc_attr( (string) $cfg['turbulence'] ); ?>"
	data-smoke-opacity="<?php echo esc_attr( (string) $cfg['smoke_opacity'] ); ?>"
	data-speed="<?php echo esc_attr( (string) $cfg['speed'] ); ?>"
	data-side-bias="<?php echo esc_attr( (string) $cfg['side_bias'] ); ?>"
	data-focus-x="<?php echo esc_attr( (string) $cfg['focus_x'] ); ?>"
	data-focus-y="<?php echo esc_attr( (string) $cfg['focus_y'] ); ?>"
	data-interactive="<?php echo $cfg['interactive'] ? 'true' : 'false'; ?>"
	data-scroll-linked="<?php echo $cfg['scroll_linked'] ? 'true' : 'false'; ?>"
	data-cursor-sensitivity="<?php echo esc_attr( (string) $cfg['cursor_sensitivity'] ); ?>"
	data-min-cursor-speed="<?php echo esc_attr( (string) $cfg['min_cursor_speed'] ); ?>"
	data-max-cursor-speed="<?php echo esc_attr( (string) $cfg['max_cursor_speed'] ); ?>"
	data-impulse-strength="<?php echo esc_attr( (string) $cfg['impulse_strength'] ); ?>"
	data-inertia="<?php echo esc_attr( (string) $cfg['inertia'] ); ?>"
	data-decay="<?php echo esc_attr( (string) $cfg['decay'] ); ?>"
	data-influence-radius="<?php echo esc_attr( (string) $cfg['influence_radius'] ); ?>"
	data-expansion="<?php echo esc_attr( (string) $cfg['expansion'] ); ?>"
	data-curl="<?php echo esc_attr( (string) $cfg['curl'] ); ?>"
	aria-hidden="true"
>
	<canvas class="absolute inset-0 block h-full w-full"></canvas>
</div>