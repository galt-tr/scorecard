# Data Model

## Players
```
Player {
  id: string
  name: string
  ghin_number?: string
  handicap_index?: number
  created_at: timestamp
}
```

## Courses
```
Course {
  id: string
  name: string
  location: string
  holes: Hole[]
  slope_rating: number
  course_rating: number
}

Hole {
  number: 1-18
  par: 3 | 4 | 5
  handicap: 1-18  // difficulty ranking
  yardage: { tee_color: yards }
}
```

## Rounds
```
Round {
  id: string
  course_id: string
  player_id: string
  date: timestamp
  tee_color: string
  scores: HoleScore[]
  total_score: number
  differential?: number  // for handicap calc
  notes?: string
}

HoleScore {
  hole_number: 1-18
  strokes: number
  putts?: number
  fairway_hit?: boolean  // par 4/5 only
  gir?: boolean  // green in regulation
  penalties?: number
}
```

## Derived Stats
- Scoring average
- Fairways hit %
- GIR %
- Putts per round
- Best/worst holes
- Head-to-head record
- Handicap trend over time
