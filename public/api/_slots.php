<?php
/**
 * Upload allow-list: the ONLY folders the admin may write to under /uploads.
 *
 * !! KEEP IN SYNC with MEDIA_SLOTS in src/content/media.ts.
 *
 *   single - one image; an upload replaces the previous upload
 *   video  - background video clips (mp4/webm); every upload is kept and the
 *            clips play one after another (add / delete / hide original / reorder)
 *   list   - a gallery of images AND videos (add / delete / hide originals / reorder)
 *   pool   - images referenced from text records (team portraits, IV menu photos)
 */
defined('CMS_OK') || exit;

return [
    'site-logo' => 'single',
    'white-glove' => 'single',
    'home-hero-video' => 'video',
    'home-team-photo' => 'single',
    'concierge-hero-video' => 'video',
    'physical-hero-video' => 'video',
    'physical-photo-1' => 'single',
    'physical-photo-2' => 'single',
    'physical-photo-3' => 'single',
    'physical-photo-4' => 'single',
    'bh-photo-1' => 'single',
    'bh-photo-2' => 'single',
    'bh-photo-3' => 'single',
    'womens-photo' => 'single',
    'iv-hero-video' => 'video',
    'nad-photos' => 'list',
    'team-group' => 'list',
    'team-owner-bg' => 'single',
    'content' => 'pool',
];
