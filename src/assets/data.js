
export const dataMongo = [
    {
        question: " If the _id field in Default_id is not defined, who creates it?",
        option1: " Administrator",
        option2: "Language Driver",
        option3: "Database",
        option4: "It is always defined",
        ans: 3,
    },
    {
        question: "  Sort order is not important for single-field indexes because",
        option1: "Ordering is not required in single-field indexes",
        option2: " MongoDB can traverse the index in either direction.",
        option3: "It results in better performance. ",
        option4: "It cannot determine the sort operation",
        ans: 2,
    },
        {
        question: " If the _id field in Default_id is not defined, who creates it?",
        option1: " Administrator",
        option2: "Language Driver",
        option3: "Database",
        option4: "It is always defined",
        ans: 3,
    },
        {
        question: " Q.3. MongoDB allows construction of multi-key indexes for arrays that have ________ values.",
        option1: " Vector",
        option2: "Scalar",
        option3: "Quantum",
        option4: "Multi-key",
        ans: 2,
    },
        {
        question: " If the _id field in Default_id is not defined, who creates it?Which of the following cannot be a multi-key index?",
        option1: " Shared key index",
        option2: "Hashed index",
        option3: "Compound",
        option4: "TTL",
        ans: [1,2],
    },
        {
        question: "Which of the following does the Hashed Index NOT do?",
        option1: " Combines all embedded documents",
        option2: " Supports equality queriesLanguage Driver",
        option3: "Stores field references in sorted order",
        option4: " Ensures an even data distribution",
        ans: 3,
    },
       {
    question: "The best way to create TTL indexes is using:",
    option1: "db.collection.createIndex() and expireAfterSeconds",
    option2: "db.items.createIndex( { item: 'hashed' } )",
    option3: "db.coll.createIndex() and 'expireAfterMinutes'",
    option4: "db.items.createIndex",
    ans: 1,
       },

       {
    question: "The coll.remove(myDoc) method ________ documents in a collection.",
    option1: "Removes",
    option2: "Deletes",
    option3: " Collects",
    option4: "Collates",
    ans: 1,
},

{
    question: "The ___ method retrieves DBCursor objects having reference to the files stored in GridFS.",
    option1: "get()",
    option2: "find()",
    option3: "getFileList()",
    option4: "hint()",
    ans: 3,
},



    {
        question: "_______ in MongoDB are collections with predefined sizes and support operations that insert and retrieve documents.",
        option1: "Uncapped collections",
        option2: "Capped collections",
        option3: "Items",
        option4: "Documents",
        ans: 2,
    },
    {
        question: "A capped collection is capped at _____.",
        option1: "4096 bytes",
        option2: "400 MB",
        option3: "1090 bytes",
        option4: "100 GB",
        ans: 1,
    },
    {
        question: "Which method is used to check if a collection is capped?",
        option1: "whethercapped()",
        option2: "notcapped()",
        option3: "isCapped()",
        option4: "uncapped()",
        ans: 3,
    },
    {
        question: "Memory-mapped files enable MongoDB to:",
        option1: "Access and manipulate data fast.",
        option2: "Manage and interact with specific data.",
        option3: "Assign data files to a dynamic memory block.",
        option4: "Remove junk data from the database.",
        ans: 1,
    },
    {
        question: "To enable journaling, start mongod with the _____ command line option.",
        option1: "Install",
        option2: "Connect",
        option3: "Sync",
        option4: "Journal",
        ans: 4,

    },


    
    
    {
        question: "A _____ manages how data is stored on a disk.",
        option1: "Database File",
        option2: "Storage Engine",
        option3: "Hardware Disk",
        option4: "Memory Map",
        ans: 2,
    },
    {
        question: "Sort operations performed without an index are terminated after exhausting ___ of memory.",
        option1: "32 GB",
        option2: "100 MB",
        option3: "32 MB",
        option4: "50 GB",
        ans: 3,
    },
    {
        question: "How many indexed fields are there in an indexed document in a compound multi-key index?",
        option1: "One",
        option2: "Two",
        option3: "Three",
        option4: "Four",
        ans: 1,
    },
    {
        question: "Which of the following operations is used to create a Unique index?",
        option1: "db.eventlog.createIndex()",
        option2: "db.collection.createIndex()",
        option3: "db.coll.createIndex()",
        option4: "db.addresses.createIndex()",
        ans: 2,
    },
    {
        question: "________ manage documents with indexed fields and ignore documents that do not contain any index field.",
        option1: "Single-entry indexes",
        option2: "Unique indexes",
        option3: "Hashed indexes",
        option4: "Sparse indexes",
        ans: 4,
    },
    
    
    {
        question: "If a sparse index returns an incomplete index, MongoDB does not use the index unless it is specified in the ___ method.",
        option1: "Create()",
        option2: "Get()",
        option3: "Hint()",
        option4: "Find()",
        ans: 3,
    },
    {
        question: "An index combining ____ and ____ indexes does not allow duplicate field values for a single field.",
        option1: "Unique, TTL",
        option2: "Sparse, Unique",
        option3: "Hashed, Multi-Key",
        option4: "TTL, Hashed",
        ans: 2,
    },
    {
        question: "____________ queries return the locations included within a specified polygon.",
        option1: "Intersection",
        option2: "Geospatial",
        option3: "Inclusion",
        option4: "Proximity",
        ans: 3,
    },
    {
        question: "Which of the following does NOT generate huge volumes of data?",
        option1: "Sensors",
        option2: "Documents",
        option3: "Global Positioning Systems",
        option4: "Automated Trackers",
        ans: 2,
    },
    {
        question: "Large volumes of data sets are also called ______.",
        option1: "Big Data",
        option2: "Large Data",
        option3: "Database",
        option4: "Data Files",
        ans: 1,
    },
    
    // gpt--------------------------------------------
    
    
    {
        question: "Complete the following: Atomicity, Consistency, ______, and Durability",
        option1: "Invention",
        option2: "Isolation",
        option3: "Independence",
        option4: "Integration",
        ans: 2,
    },
    {
        question: "FlockDB was created by ________ for relationship related analytics.",
        option1: "Facebook",
        option2: "LinkedIn",
        option3: "Twitter",
        option4: "Instagram",
        ans: 3,
    },
    {
        question: "Which of the following is NOT a feature of RDBMS?",
        option1: "Data stored in a relational model in tabular format.",
        option2: "RDBMS follows a flexible schema.",
        option3: "RDBMS supports vertical scaling.",
        option4: "RDBMS is ACID compliant.",
        ans: 2,
    },
    {
        question: "The CAP theorem states that ______________.",
        option1: "If the data does not satisfy predefined constraints, it is not persisted.",
        option2: "In any distributed system only two of the three properties can be used simultaneously.",
        option3: "Data and its relationships can be stored with other data in the form of nodes and edges.",
        option4: "Individual data elements can be classified as a group.",
        ans: 2,
    },
    {
        question: "MongoDB defines indexes at the _________ level.",
        option1: "Application",
        option2: "Collection",
        option3: "Indexing",
        option4: "Execution",
        ans: 2,
    },

]

