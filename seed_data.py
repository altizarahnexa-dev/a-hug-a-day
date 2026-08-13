import json

flavor_list = [
  { "name": "Social Bride", "notes": "𝑩𝒖𝒍𝒈𝒂𝒓𝒊𝒂𝒏 𝑹𝒐𝒔𝒆 • 𝑳𝒊𝒍𝒍𝒚 • 𝑺𝒂𝒏𝒅𝒂𝒍𝒘𝒐𝒐𝒅", "sort_order": 1 },
  { "name": "Pearl Bloom", "notes": "𝑪𝒉𝒆𝒓𝒓𝒚 𝑩𝒍𝒐𝒔𝒔𝒐𝒎𝒔 • 𝑷𝒆𝒐𝒏𝒚 • 𝑴𝒂𝒈𝒏𝒐𝒍𝒊𝒂 • 𝑵𝒆𝒓𝒐𝒍𝒊 • 𝑽𝒂𝒏𝒊𝒍𝒍𝒂", "sort_order": 2 },
  { "name": "Purple Sky", "notes": "𝑳𝒂𝒗𝒆𝒏𝒅𝒆𝒓 • 𝑱𝒂𝒔𝒎𝒊𝒏", "sort_order": 3 },
  { "name": "Sun Club", "notes": "𝑷𝒊𝒏𝒆𝒂𝒑𝒑𝒍𝒆 • 𝑶𝒓𝒂𝒏𝒈𝒆 • 𝑨𝒑𝒑𝒍𝒆", "sort_order": 4 },
  { "name": "Noir Cuir", "notes": "𝑹𝒐𝒂𝒔𝒕𝒆𝒅 𝑪𝒐𝒇𝒇𝒆𝒆 • 𝑳𝒆𝒂𝒕𝒉𝒆𝒓 • 𝑪𝒉𝒐𝒄𝒐𝒍𝒂𝒕𝒆", "sort_order": 5 },
  { "name": "By the Sea", "notes": "𝑭𝒓𝒆𝒔𝒉 𝑶𝒄𝒆𝒂𝒏 𝑬𝒖𝒄𝒂𝒍𝒚𝒑𝒕𝒖𝒔 𝑮𝒓𝒆𝒆𝒏 𝑻𝒆𝒂 𝑪𝒉𝒂𝒎𝒐𝒎𝒊𝒍𝒆", "sort_order": 6 }
]

print(json.dumps(flavor_list))
