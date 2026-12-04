import type { Track } from '../types'

export const tracks: Track[] = [
  {
    id: 'python-foundations',
    title: 'Python Foundations',
    description: 'Basic Python skills for security analysis (lower priority)',
    icon: '🐍',
    status: 'available',
    lessons: [
      {
        id: 1,
        title: 'Variables and Data Types',
        type: 'python',
        content: '# Variables and Data Types\n\nIn Python, variables are dynamically typed. You don\'t need to declare types.\n\n```python\n# Numbers\nx = 42\ny = 3.14\n\n# Strings\nname = "Alice"\n\n# Lists\nnumbers = [1, 2, 3, 4, 5]\n```\n\n**Exercise:** Create a variable called `result` that stores the sum of 10 and 20.',
        starterCode: '# Write your code here\n',
        tests: ['result == 30'],
        hints: ['Use the + operator to add numbers', 'Assign the result to a variable named result'],
        solution: 'result = 10 + 20'
      },
      {
        id: 2,
        title: 'Lists and Loops',
        type: 'python',
        content: '# Lists and Loops\n\nLists are ordered collections in Python. You can iterate over them with loops.\n\n```python\nnumbers = [1, 2, 3, 4, 5]\nfor n in numbers:\n    print(n * 2)\n```\n\n**Exercise:** Calculate the sum of all numbers in the list `[1, 2, 3, 4, 5]` and store it in `total`.',
        starterCode: 'numbers = [1, 2, 3, 4, 5]\n# Write your code here\n',
        tests: ['total == 15'],
        hints: ['Initialize total to 0', 'Loop through numbers and add each to total', 'Or use the sum() function'],
        solution: 'numbers = [1, 2, 3, 4, 5]\ntotal = sum(numbers)'
      },
      {
        id: 3,
        title: 'Functions',
        type: 'python',
        content: '# Functions\n\nFunctions let you reuse code.\n\n```python\ndef greet(name):\n    return f"Hello, {name}!"\n```\n\n**Exercise:** Write a function `square(x)` that returns x squared.',
        starterCode: '# Write your function here\n',
        tests: ['square(5) == 25', 'square(-3) == 9'],
        hints: ['Use def to define a function', 'Return x * x or x ** 2'],
        solution: 'def square(x):\n    return x * x'
      },
      {
        id: 4,
        title: 'NumPy Basics',
        type: 'python',
        content: '# NumPy Basics\n\nNumPy is essential for numerical computing in security analysis.\n\n```python\nimport numpy as np\narr = np.array([1, 2, 3, 4, 5])\nmean = np.mean(arr)\n```\n\n**Exercise:** Create a NumPy array from `[1, 2, 3, 4, 5]` and calculate its mean. Store the result in `mean_value`.',
        starterCode: 'import numpy as np\n# Write your code here\n',
        tests: ['abs(mean_value - 3.0) < 0.001'],
        hints: ['Use np.array() to create an array', 'Use np.mean() to calculate the mean'],
        solution: 'import numpy as np\narr = np.array([1, 2, 3, 4, 5])\nmean_value = np.mean(arr)'
      }
    ]
  },
  {
    id: 'python-sidechannel',
    title: 'Python for Side-Channel Analysis',
    description: 'Simulate and analyze power traces, implement CPA and DFA attacks',
    icon: '📊',
    status: 'available',
    lessons: [
      {
        id: 1,
        title: 'Generating Power Traces',
        type: 'python',
        content: '# Generating Simulated AES Power Traces\n\nIn side-channel analysis, we measure power consumption during cryptographic operations. The Hamming weight (number of set bits) of intermediate values often correlates with power consumption.\n\n```python\nimport numpy as np\n\ndef hamming_weight(x):\n    return bin(x).count(\'1\')\n\ndef aes_sbox(x):\n    # Simplified AES S-box (first few values)\n    sbox = [0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5]\n    return sbox[x & 0x07] if x < 8 else x\n```\n\n**Exercise:** Implement a function `generate_trace(plaintext, key)` that returns a simulated power trace. The trace should be based on the Hamming weight of the AES S-box output for the first byte.\n\nThe trace should be an array of 1000 samples with Gaussian noise (mean=0, std=0.5).',
        starterCode: 'import numpy as np\n\ndef hamming_weight(x):\n    return bin(x).count(\'1\')\n\ndef aes_sbox(x):\n    # Simplified AES S-box\n    sbox = [0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5,\n            0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76]\n    return sbox[x & 0x0f]\n\ndef generate_trace(plaintext, key):\n    # TODO: Implement this function\n    pass\n',
        tests: [
          'len(generate_trace(0x00, 0x00)) == 1000',
          'isinstance(generate_trace(0x00, 0x00), np.ndarray)'
        ],
        hints: [
          'XOR the plaintext byte with the key byte',
          'Pass the result through the S-box',
          'Calculate Hamming weight of the S-box output',
          'Create an array of 1000 samples: base HW + noise',
          'Use np.random.normal(0, 0.5, 1000) for noise'
        ],
        solution: 'import numpy as np\n\ndef hamming_weight(x):\n    return bin(x).count(\'1\')\n\ndef aes_sbox(x):\n    sbox = [0x63, 0x7c, 0x77, 0x7b, 0xf2, 0x6b, 0x6f, 0xc5,\n            0x30, 0x01, 0x67, 0x2b, 0xfe, 0xd7, 0xab, 0x76]\n    return sbox[x & 0x0f]\n\ndef generate_trace(plaintext, key):\n    # XOR plaintext with key\n    xored = plaintext ^ key\n    # Apply S-box\n    sbox_out = aes_sbox(xored)\n    # Hamming weight as power model\n    hw = hamming_weight(sbox_out)\n    # Generate trace with noise\n    noise = np.random.normal(0, 0.5, 1000)\n    trace = hw + noise\n    return trace'
      }
    ]
  },
  {
    id: 'c-embedded',
    title: 'C for Embedded Security',
    description: 'Pointers, bit operations, volatile, constant-time code',
    icon: '⚙️',
    status: 'coming-soon',
    lessons: []
  },
  {
    id: 'assembly',
    title: 'RISC-V / ARM Assembly',
    description: 'Low-level code analysis for hardware security',
    icon: '🔧',
    status: 'coming-soon',
    lessons: []
  },
  {
    id: 'networking',
    title: 'Networking Basics',
    description: 'TCP/IP, TLS, device authentication, firmware updates',
    icon: '🌐',
    status: 'coming-soon',
    lessons: []
  },
  {
    id: 'hardware-interfaces',
    title: 'Hardware Interfaces',
    description: 'UART, SPI, I2C, JTAG/SWD protocols',
    icon: '🔌',
    status: 'coming-soon',
    lessons: []
  },
  {
    id: 'cryptography',
    title: 'Cryptography',
    description: 'AES internals, RSA/ECC, post-quantum overview',
    icon: '🔐',
    status: 'coming-soon',
    lessons: []
  },
  {
    id: 'firmware-security',
    title: 'Firmware Security',
    description: 'Secure boot, memory protection, Ghidra basics',
    icon: '💾',
    status: 'coming-soon',
    lessons: []
  },
  {
    id: 'ai-sidechannel',
    title: 'AI for Side-Channel',
    description: 'Machine learning and deep learning for SCA',
    icon: '🤖',
    status: 'coming-soon',
    lessons: []
  }
]

export function getTrackById(id: string): Track | undefined {
  return tracks.find(t => t.id === id)
}
