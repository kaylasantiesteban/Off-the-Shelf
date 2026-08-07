export type StateProfile = { name:string; abbr:string; count?:number; districts?:number; note:string };

const names: Record<string,string> = {
  AL:"Alabama",AK:"Alaska",AZ:"Arizona",AR:"Arkansas",CA:"California",CO:"Colorado",CT:"Connecticut",DE:"Delaware",FL:"Florida",GA:"Georgia",HI:"Hawaii",ID:"Idaho",IL:"Illinois",IN:"Indiana",IA:"Iowa",KS:"Kansas",KY:"Kentucky",LA:"Louisiana",ME:"Maine",MD:"Maryland",MA:"Massachusetts",MI:"Michigan",MN:"Minnesota",MS:"Mississippi",MO:"Missouri",MT:"Montana",NE:"Nebraska",NV:"Nevada",NH:"New Hampshire",NJ:"New Jersey",NM:"New Mexico",NY:"New York",NC:"North Carolina",ND:"North Dakota",OH:"Ohio",OK:"Oklahoma",OR:"Oregon",PA:"Pennsylvania",RI:"Rhode Island",SC:"South Carolina",SD:"South Dakota",TN:"Tennessee",TX:"Texas",UT:"Utah",VT:"Vermont",VA:"Virginia",WA:"Washington",WV:"West Virginia",WI:"Wisconsin",WY:"Wyoming",DC:"District of Columbia"
};

const known: Record<string,Partial<StateProfile>> = {
  FL:{count:2304,note:"PEN America reported 2,304 public-school book-ban instances in Florida during the 2024–25 school year."},
  TX:{count:1781,note:"PEN America reported 1,781 public-school book-ban instances in Texas during the 2024–25 school year."},
  TN:{count:1622,note:"PEN America reported 1,622 public-school book-ban instances in Tennessee during the 2024–25 school year."},
};

export const stateProfiles: Record<string,StateProfile> = Object.fromEntries(Object.entries(names).map(([abbr,name])=>[abbr,{abbr,name,count:known[abbr]?.count,districts:known[abbr]?.districts,note:known[abbr]?.note||"An exact state total is not displayed in this curated 2024–25 snapshot. That does not mean zero: PEN documented activity in 23 states that year and in 45 states since 2021, while many challenges are never reported."}])) as Record<string,StateProfile>;
export const stateOptions = Object.values(stateProfiles).sort((a,b)=>a.name.localeCompare(b.name));
