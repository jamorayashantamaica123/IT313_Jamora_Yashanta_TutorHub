INSERT INTO public.sessions (
    id,
    subject,
    tutor,
    category,
    description,
    day,
    start_time,
    end_time,
    room,
    lat,
    lng,
    seats,
    color
)
VALUES
(
    1,
    'Basic Algebra',
    'Angela Cruz',
    'Math',
    'Learn basic algebra and solve equations.',
    'Mon',
    '09:00:00',
    '10:00:00',
    'Library Room 1',
    8.485,
    124.648,
    5,
    '#A3B18A'
),
(
    2,
    'General Biology',
    'Mark Santos',
    'Science',
    'Review cells, genetics, and biology concepts.',
    'Tue',
    '10:00:00',
    '11:00:00',
    'Science Building',
    8.486,
    124.649,
    4,
    '#A3B18A'
),
(
    3,
    'English Grammar',
    'Sophia Reyes',
    'Languages',
    'Improve grammar, writing, and communication.',
    'Wed',
    '13:00:00',
    '14:00:00',
    'Library Room 2',
    8.487,
    124.650,
    6,
    '#A3B18A'
),
(
    4,
    'Introduction to Python',
    'John Garcia',
    'Programming',
    'Understand Python fundamentals and syntax.',
    'Thu',
    '14:00:00',
    '15:00:00',
    'Computer Laboratory',
    8.488,
    124.651,
    5,
    '#A3B18A'
),
(
    5,
    'Business Mathematics',
    'Maria Lopez',
    'Business',
    'Learn mathematical concepts used in business.',
    'Fri',
    '09:00:00',
    '10:00:00',
    'Library Room 3',
    8.489,
    124.652,
    3,
    '#A3B18A'
),
(
    6,
    'Physics Fundamentals',
    'Daniel Flores',
    'Science',
    'Understand motion, force, and energy.',
    'Sat',
    '11:00:00',
    '12:00:00',
    'Science Building',
    8.486,
    124.649,
    4,
    '#A3B18A'
),
(
    7,
    'Academic Writing',
    'Isabella Torres',
    'Languages',
    'Learn essay writing and research skills.',
    'Mon',
    '13:00:00',
    '14:00:00',
    'Library Room 3',
    8.489,
    124.652,
    5,
    '#A3B18A'
),
(
    8,
    'Web Development Basics',
    'Michael Ramos',
    'Programming',
    'Learn HTML, CSS, and JavaScript basics.',
    'Tue',
    '15:00:00',
    '16:00:00',
    'Computer Laboratory',
    8.488,
    124.651,
    4,
    '#A3B18A'
)
ON CONFLICT (id) DO UPDATE SET
    subject = EXCLUDED.subject,
    tutor = EXCLUDED.tutor,
    category = EXCLUDED.category,
    description = EXCLUDED.description,
    day = EXCLUDED.day,
    start_time = EXCLUDED.start_time,
    end_time = EXCLUDED.end_time,
    room = EXCLUDED.room,
    lat = EXCLUDED.lat,
    lng = EXCLUDED.lng,
    seats = EXCLUDED.seats,
    color = EXCLUDED.color;

-- Synchronize the generated ID sequence.
SELECT setval(
    pg_get_serial_sequence('public.sessions', 'id'),
    COALESCE((SELECT MAX(id) FROM public.sessions), 1),
    EXISTS (SELECT 1 FROM public.sessions)
);

-- Verify inserted sessions.
SELECT
    id,
    subject,
    tutor,
    category,
    day,
    start_time,
    end_time,
    seats
FROM public.sessions
ORDER BY id;