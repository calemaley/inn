export type Page = 'home' | 'events' | 'case-studies' | 'partners' | 'marketplace';
export type Sub  = 'get-started' | 'schedule-event' | 'buy-coffee' | 'thank-you' | string;
export type Pay  = 'card' | 'mpesa';

export interface AppState {
  page: Page;
  sub:  Sub;
  pay:  Pay;
  cb:   boolean;
  cat:  string;
}

export const INITIAL_STATE: AppState = {
  page: 'home', sub: 'get-started', pay: 'card', cb: false, cat: 'All',
};

export const NAV_CONFIG: Record<Page, { k: string; l: string }[]> = {
  home:           [{ k:'get-started',    l:'Get started'      },
                   { k:'schedule-event', l:'Schedule event'   },
                   { k:'buy-coffee',     l:'Buy us a coffee'  }],
  events:         [{ k:'upcoming', l:'Upcoming' }, { k:'past', l:'Past' }],
  'case-studies': [{ k:'see-all', l:'See all' }],
  partners:       [{ k:'see-all', l:'See all'  }, { k:'join-us', l:'Join us' }],
  marketplace:    [{ k:'see-all', l:'See all'  }, { k:'add',     l:'Add'     }],
};

export const MOBILE_TITLES: Record<string, string> = {
  'get-started':    'Get started',
  'schedule-event': 'Schedule event',
  'buy-coffee':     'Buy us a coffee',
  'thank-you':      'Thank you',
  home:             'Home',
  events:           'Events',
  'case-studies':   'Case studies',
  partners:         'Partners',
  marketplace:      'Marketplace',
};
