export const categories = [
  { id: 'all', name: 'All Products' },
  { id: 'offers', name: 'Offer' },
  { id: 'touchbooks', name: 'Touchbooks' },
  { id: 'projectors', name: 'Projecters' },
  { id: 'interactive-panels', name: 'Interactive Panels' },
  { id: 'signages', name: 'Signages' },
  { id: 'active-led', name: 'Active LED' },
  { id: 'home-theater', name: 'Home Theater' },
  { id: 'av-receivers', name: 'Audio Video Receiver' },
  { id: 'speakers', name: 'Speakers' },
  { id: 'hdmi-cables', name: 'HDMI Cables' },
  { id: 'tvs', name: 'TV' },
  { id: 'projector-lamps', name: 'Projector Lamps' },
  { id: 'professional-lamps', name: 'Professional Lamps' },
  { id: 'professional-audio', name: 'Professional Audio' },
  { id: 'teleprompters', name: 'Teleprompters' },
  { id: 'vc-cameras', name: 'VC Cameras' },
  { id: 'vc-solutions', name: 'VC Solutions' },
  { id: 'video-conferencing', name: 'Video Conferencing Equipments' }
];

export const products = [
  {
    id: 'p1',
    name: 'OptiView 4K Ultra Short Throw Projector',
    category: 'projectors',
    price: 74900.00,
    rating: { rate: 4.8, count: 124 },
    image: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1535016120720-40c646be5580?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'Experience theater-grade viewing at home. This 4K ultra short throw laser projector delivers a massive 120-inch display from just inches away, featuring 2500 ANSI lumens, HDR10, and integrated Dolby Audio.',
    features: [
      '4K UHD Resolution with HDR10 support',
      'Ultra-short throw ratio: 120-inch display at just 7 inches',
      'Laser light source with 25,000 hours lifespan',
      'Built-in 30W Dolby Audio surround sound system'
    ],
    specs: {
      'Projection Tech': 'DLP Laser',
      'Brightness': '2500 ANSI Lumens',
      'Contrast Ratio': '1,500,000:1',
      'Ports': '3x HDMI 2.1, 2x USB-A, 1x Optical'
    },
    sizes: [],
    colors: [
      { name: 'Stealth Black', hex: '#0f172a' },
      { name: 'Core Silver', hex: '#94a3b8' }
    ],
    featured: true
  },
  {
    id: 'p2',
    name: 'Veloce Quantum 65" 4K Smart TV',
    category: 'tvs',
    price: 54900.00,
    rating: { rate: 4.9, count: 98 },
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=800&auto=format&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509281373149-e957c6296406?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1461151304267-38535e780c79?q=80&w=800&auto=format&fit=crop'
    ],
    description: 'Immerse yourself in spectacular colors. The Veloce Quantum TV features QLED quantum-dot technology, a 120Hz refresh rate for fluid motions, Dolby Vision IQ, and hands-free voice controls.',
    features: [
      'Quantum Dot QLED Panel with 100% Color Volume',
      '120Hz native refresh rate for gaming and sports',
      'Dolby Vision IQ & Dolby Atmos integrated',
      'Smart OS with built-in streaming apps and voice control'
    ],
    specs: {
      'Panel Size': '65 inches',
      'Backlight': 'Full Array Local Dimming',
      'OS': 'Veloce Smart Hub',
      'Weight': '22.4 kg'
    },
    sizes: [],
    colors: [
      { name: 'Stealth Black', hex: '#020617' }
    ],
    featured: true
  },
  {
    id: 'p3',
    name: 'Pro-Grade Ultra High Speed HDMI 2.1 Cable',
    category: 'hdmi-cables',
    price: 1999.00,
    rating: { rate: 4.7, count: 54 },
    image: 'https://images.unsplash.com/photo-1610438235354-a6fa524e6a91?q=80&w=800&auto=format&fit=crop',
    description: 'Unlock maximum performance. This braided HDMI 2.1 cable supports 48Gbps bandwidth, 8K at 60Hz, 4K at 120Hz, eARC, and Dynamic HDR, featuring gold-plated connectors and heavy-duty triple shielding.',
    features: [
      'Full 48Gbps bandwidth for uncompressed HDMI 2.1 features',
      'Supports 8K@60Hz, 4K@120Hz, and 10K resolutions',
      'Double-braided nylon exterior for extreme durability',
      'Gold-plated contacts and zinc alloy shells'
    ],
    specs: {
      'Cable Length': '6.5 feet (2 meters)',
      'Bandwidth': '48Gbps',
      'Certification': 'Ultra High Speed HDMI',
      'Shielding': 'Triple-layer copper shielding'
    },
    sizes: ['1.5m', '2m', '3m'],
    colors: [
      { name: 'Braided Obsidian', hex: '#090d16' },
      { name: 'Carbon Grey', hex: '#64748b' }
    ],
    featured: true
  },
  {
    id: 'p4',
    name: 'Veloce View 4K PTZ Video Conference Camera',
    category: 'vc-cameras',
    price: 18900.00,
    rating: { rate: 4.6, count: 180 },
    image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?q=80&w=800&auto=format&fit=crop',
    description: 'Upgrade your remote collaboration setup. Our 4K PTZ conference camera features 5x optical zoom, AI autoframing, speaker tracking, and USB plug-and-play setup. Perfect for executive meeting hubs.',
    features: [
      'Ultra HD 4K sensor at 30 frames per second',
      'Pan-Tilt-Zoom with 5x optical zoom and 90° field of view',
      'AI active participant framing and auto speaker tracking',
      'USB-C plug-and-play with Zoom, Teams, and Google Meet'
    ],
    specs: {
      'Sensor': '1/2.8" Sony CMOS Sensor',
      'Rotation Range': 'Pan: ±170°, Tilt: -30° to +90°',
      'Audio': 'Built-in dual beamforming microphones',
      'Mount': 'Wall, ceiling, or tripod mountable'
    },
    sizes: [],
    colors: [
      { name: 'Stealth Black', hex: '#1e293b' },
      { name: 'Platinum Silver', hex: '#94a3b8' }
    ],
    featured: false
  },
  {
    id: 'p5',
    name: 'RetroMax Multi-Format VCR Player',
    category: 'professional-audio',
    price: 9900.00,
    rating: { rate: 4.5, count: 215 },
    image: 'https://images.unsplash.com/photo-1601987177651-8edfe6c20009?q=80&w=800&auto=format&fit=crop',
    description: 'Revive your classic home tape archive. This 4-head Hi-Fi stereo VCR player brings vintage VHS tapes back to life, featuring automatic head cleaners, commercial skip tracking, and digital HDMI output converter.',
    features: [
      '4-head system for superior VHS playback and freeze-frame',
      'Integrated HDMI conversion upscales video output to 1080p',
      'Hi-Fi stereo sound with automatic tracking adjustment',
      'Auto-rewind and automatic video head cleaning mechanism'
    ],
    specs: {
      'Tape Formats': 'Standard VHS, S-VHS',
      'Outputs': 'HDMI (Upscaled), RCA Composite Audio/Video',
      'Audio': 'Hi-Fi Stereo',
      'Power': '110-220V dual voltage adapter'
    },
    sizes: [],
    colors: [
      { name: 'Midnight Charcoal', hex: '#0f172a' }
    ],
    featured: false
  },
  {
    id: 'p6',
    name: 'Veloce Guardian 8-Channel 4K DVR',
    category: 'video-conferencing',
    price: 24900.00,
    rating: { rate: 4.8, count: 67 },
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop',
    description: 'Secure your property. The Veloce Guardian is an 8-channel professional DVR system supporting continuous 4K video recording, pre-installed 2TB surveillance hard drive, smart motion alerts, and remote app viewing.',
    features: [
      '8 channels supporting up to 4K resolution analog cameras',
      '2TB pre-installed security-grade SATA hard drive',
      'Advanced H.265+ video compression for optimized storage',
      'Remote viewing app with real-time push motion alerts'
    ],
    specs: {
      'Storage': 'Supports up to 8TB SATA HDD',
      'Inputs': '8x BNC Channels, 1x RCA Audio',
      'Outputs': '1x HDMI (4K), 1x VGA',
      'Compression': 'H.265+ / H.265 / H.264'
    },
    sizes: [],
    colors: [
      { name: 'Dark Void', hex: '#020617' }
    ],
    featured: true
  },
  {
    id: 'p7',
    name: 'Shielded Cat6 Ethernet Cable (50ft)',
    category: 'hdmi-cables',
    price: 999.00,
    rating: { rate: 4.7, count: 142 },
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop',
    description: 'High-speed network interface cord. Heavy-duty shielded Cat6 ethernet cable delivering up to 10Gbps transfer speeds for lag-free video streaming and video security networking.',
    features: [
      'Supports speeds up to 10Gbps and 550MHz bandwidth',
      'STP (Shielded Twisted Pair) protection against interference',
      'Snagless RJ45 connectors with gold contacts',
      'UV-resistant weatherproof jacket for outdoor routing'
    ],
    specs: {
      'Length': '50 feet (15 meters)',
      'Category': 'Cat6 STP',
      'Jacket': 'CMX outdoor rated PVC',
      'Wire Gauge': '24 AWG Bare Copper'
    },
    sizes: ['25ft', '50ft', '100ft'],
    colors: [
      { name: 'Cyber Blue', hex: '#2563eb' },
      { name: 'Carbon Black', hex: '#111827' }
    ],
    featured: false
  },
  {
    id: 'p8',
    name: 'Dome-Cam HD Smart Security Camera',
    category: 'vc-cameras',
    price: 4900.00,
    rating: { rate: 4.9, count: 156 },
    image: 'https://images.unsplash.com/photo-1524678606370-a47ad25cb82a?q=80&w=800&auto=format&fit=crop',
    description: 'Indoor/outdoor security dome camera featuring night vision, 1440p HD sensor, two-way audio communications, and integrated smart tracking.',
    features: [
      '1440p (2K) crystal clear resolution video recording',
      'Infrared night vision up to 60 feet in pitch blackness',
      'Weatherproof IP66 enclosure for outdoor mounting',
      'Integrated speaker and microphone for two-way audio talk'
    ],
    specs: {
      'Lens': '3.6mm fixed focal length lens',
      'Night Vision': '12x 850nm IR LED lights',
      'Enclosure': 'IP66 Weatherproof rated dome housing',
      'Connectivity': '2.4GHz Wi-Fi / PoE Ethernet option'
    },
    sizes: [],
    colors: [
      { name: 'Pearl White', hex: '#f8fafc' },
      { name: 'Stealth Black', hex: '#0f172a' }
    ],
    featured: true
  }
];
